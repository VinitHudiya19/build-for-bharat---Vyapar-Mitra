import uuid
import pytest
from fastapi.testclient import TestClient
import app as vm

@pytest.fixture
def client(tmp_path,monkeypatch):
    monkeypatch.setattr(vm,'DB',tmp_path/'test.db')
    monkeypatch.setattr(vm,'runtime_credentials',{})
    monkeypatch.delenv('GROQ_API_KEY',raising=False)
    monkeypatch.delenv('SARVAM_API_KEY',raising=False)
    vm.init()
    return TestClient(vm.app)

def submit(c,*actions,req=None):
    return c.post('/api/commit',json={'request_id':req or str(uuid.uuid4()),'confirmed':True,'actions':actions})
def state(c): return c.get('/api/state').json()
def add(c):
    assert c.post('/api/products',json={'name':'Biscuit','price':'10','reorder':5}).status_code==201
    assert submit(c,{'kind':'purchase','product':'Biscuit','qty':20,'amount':'140'}).status_code==200

def test_preview_does_not_save(client):
    r=client.post('/api/preview',json={'text':'Aaj 2500 ki cash sale hui aur Ramesh ko 500 ka udhaar diya'}).json()
    assert r['type']=='draft' and len(r['actions'])==2
    assert state(client)['sales']==0

def test_credit_and_repayment(client):
    assert submit(client,{'kind':'sale','amount':'500','payment':'credit','person':'Ramesh'}).status_code==200
    assert state(client)['cash']==0 and state(client)['receivables']==50000
    assert submit(client,{'kind':'collection','amount':'200','person':'Ramesh'}).status_code==200
    s=state(client); assert s['sales']==50000 and s['cash']==20000 and s['receivables']==30000

def test_stock_profit_and_journal(client):
    add(client)
    assert submit(client,{'kind':'sale','amount':'50','product':'Biscuit','qty':5}).status_code==200
    s=state(client); assert s['products'][0]['stock']==15 and s['net_profit']==1500
    with vm.db() as c:
        assert all(r[1]==0 for r in c.execute('SELECT tx_id,SUM(debit-credit) FROM journal GROUP BY tx_id'))
        assert vm.sum_account(c,'inventory:1')==10500

def test_atomic_rollback(client):
    add(client)
    r=submit(client,{'kind':'sale','amount':'30'},{'kind':'sale','product':'Biscuit','qty':21,'amount':'210'})
    assert r.status_code==400 and state(client)['sales']==0 and state(client)['products'][0]['stock']==20

def test_duplicate_protection(client):
    req=str(uuid.uuid4()); a={'kind':'sale','amount':'123.45'}
    one=submit(client,a,req=req); two=submit(client,a,req=req)
    assert one.status_code==two.status_code==200 and one.json()==two.json() and state(client)['sales']==12345
    assert submit(client,{'kind':'sale','amount':'200'},req=req).status_code==409

def test_no_confirmation(client):
    assert client.post('/api/commit',json={'request_id':str(uuid.uuid4()),'confirmed':False,'actions':[{'kind':'sale','amount':10}]}).status_code==422
    assert state(client)['sales']==0

def test_excessive_repayment(client):
    assert submit(client,{'kind':'collection','person':'Nobody','amount':'200'}).status_code==400
    assert not state(client)['customers']

def test_decimal_validation(client):
    for amount in ['0','-2','12.345','NaN']:
        assert submit(client,{'kind':'sale','amount':amount}).status_code==422

def test_unknown_cost_not_fabricated(client):
    assert submit(client,{'kind':'sale','amount':'50'}).status_code==200
    assert state(client)['net_profit'] is None and state(client)['unknown_cost_sales']==5000

def test_supplier_projection(client):
    assert client.post('/api/products',json={'name':'Rice','price':60}).status_code==201
    assert submit(client,{'kind':'opening_cash','amount':1000},{'kind':'purchase','amount':1500,'product':'Rice','qty':30,'payment':'credit','person':'Supplier','due':vm.today()}).status_code==200
    assert state(client)['forecast']==-50000
    assert submit(client,{'kind':'supplier_payment','person':'Supplier','amount':200}).status_code==200
    s=state(client); assert s['payables']==130000 and s['cash']==80000 and s['forecast']==-50000

def test_unknown_command_and_question(client):
    for text in ['Maybe 500 or 1500 sale','500 ki sale nahi hui','500 cash and 600 nonsense']:
        assert client.post('/api/preview',json={'text':text}).json()['type']=='clarify'
    assert client.post('/api/preview',json={'text':'Aaj kitna profit hua?'}).json()['type']=='answer'

def test_demo_and_static(client):
    assert client.get('/').status_code==200
    assert client.post('/api/demo',json={}).status_code==200
    s=state(client)
    assert s['demo'] and s['forecast']<0
    assert len(s['products'])==8
    assert len(s['customers'])==4 and len(s['suppliers'])==2
    assert all(day['sales']>0 for day in s['trend'])
    assert {transaction['kind'] for transaction in s['transactions']}=={
        'opening_cash','sale','collection','purchase','supplier_payment','expense'
    }
    assert [transaction['day'] for transaction in s['transactions']]==sorted(
        (transaction['day'] for transaction in s['transactions']),reverse=True)
    with vm.db() as c:
        assert not c.execute('SELECT tx_id FROM journal GROUP BY tx_id HAVING SUM(debit-credit) != 0').fetchall()
    assert client.post('/api/demo',json={}).status_code==409

def test_hindi_demo_commands(client):
    client.post('/api/demo',json={})
    s=state(client)
    for text, label, amount in [
        ('आज कितना मुनाफा हुआ?', 'मुनाफ़ा', s['net_profit']),
        ('कितना उधार बाकी है?', 'ग्राहकों से', s['receivables']),
        ('आने वाले भुगतानों का हिसाब?', 'सात दिन', s['forecast']),
        ('आज का सारांश', 'आज की बिक्री', s['sales']),
    ]:
        reply=client.post('/api/preview',json={'text':text,'language':'hi'}).json()
        assert reply['type']=='answer' and label in reply['message'] and vm.money(amount) in reply['message'], (text,reply)
    for text in ('आज 500 की नकद बिक्री हुई','रमेश को 500 का उधार दिया',
                 'रमेश ने 200 वापस दिए नकद','5 बिस्कुट 50 रुपये नकद बिक्री','बिजली खर्च 800 रुपये नकद'):
        reply=client.post('/api/preview',json={'text':text,'language':'hi'}).json()
        assert reply['type']=='draft', (text,reply)

def test_weighted_cost_rounding(client):
    assert client.post('/api/products',json={'name':'Item','price':10}).status_code==201
    assert submit(client,{'kind':'purchase','product':'Item','qty':3,'amount':'1.00'}).status_code==200
    for _ in range(3): assert submit(client,{'kind':'sale','product':'Item','qty':1,'amount':'1.00'}).status_code==200
    with vm.db() as c: assert vm.sum_account(c,'inventory:1')==0 and vm.sum_account(c,'cogs')==100

def test_spoken_credit_sale_correction_and_collection(client):
    add(client)
    draft = client.post('/api/preview',json={'text':'Sold three Biscuit for thirty to Ramesh on credit'}).json()
    assert draft['type']=='draft'
    corrected = client.post('/api/preview',json={'text':'Sold 2 Biscuit for 20 to Ramesh on credit'}).json()
    assert corrected['type']=='draft'
    assert state(client)['products'][0]['stock']==20
    assert state(client)['customers']==[]
    request_id=str(uuid.uuid4())
    assert submit(client,*corrected['actions'],req=request_id).status_code==200
    assert submit(client,*corrected['actions'],req=request_id).status_code==200
    assert state(client)['products'][0]['stock']==18
    repayment=client.post('/api/preview',json={'text':'Ramesh ne 10 wapas diye cash'}).json()
    assert repayment['type']=='draft'
    assert submit(client,*repayment['actions']).status_code==200
    s=state(TestClient(vm.app))
    assert (s['sales'],s['receivables'],s['cash'],s['net_profit'])==(2000,1000,-13000,600)

def test_preview_rejects_insufficient_stock_and_unknown_customer(client):
    add(client)
    for command in ('Sold 21 Biscuit for 210 cash','Nobody ne 10 wapas diye cash',
                    'Sold Biscuit for 50 cash','Sold 1.5 Biscuit for 50 cash'):
        assert client.post('/api/preview',json={'text':command}).json()['type']=='clarify'
    assert state(client)['customers']==[]
    assert state(client)['products'][0]['stock']==20

def test_no_key_startup_and_provider_messages(client):
    assert client.get('/healthz').json()=={'status':'ok'}
    assert client.get('/api/config').json()=={'sarvam':False,'groq':False}
    assert client.post('/api/transcribe',files={'audio':('test.webm',b'test','audio/webm')}).status_code==503
    assert client.post('/api/speak',json={'text':'Test'}).status_code==503
    assert 'Groq is not configured' in client.post('/api/preview',json={'text':'Unknown'}).json()['message']

def test_groq_schema_and_provider_failure(client,monkeypatch):
    add(client)
    monkeypatch.setenv('GROQ_API_KEY','test-key')
    monkeypatch.delenv('GROQ_MODEL',raising=False)
    def respond(url,**kwargs):
        assert url=='https://api.groq.com/openai/v1/chat/completions'
        assert kwargs['headers']['Authorization']=='Bearer test-key'
        assert kwargs['json']['model']=='openai/gpt-oss-20b'
        schema=kwargs['json']['response_format']['json_schema']
        action=schema['schema']['properties']['actions']['items']
        assert schema['strict'] and set(action['required'])==set(action['properties'])
        return vm.httpx.Response(200,request=vm.httpx.Request('POST',url),json={
            'choices':[{'message':{'content':vm.json.dumps({'actions':[{
                'kind':'sale','amount':'20.00','payment':'credit','person':'Ramesh','product':'Biscuit','qty':2,
                'note':'','due':None
            }]})}}]})
    monkeypatch.setattr(vm.httpx,'post',respond)
    assert client.post('/api/preview',json={'text':'रमेशला दोन बिस्किटे वीस रुपयांना उधारीवर विकली'}).json()['engine']=='Groq'
    def unavailable(*args,**kwargs):
        raise vm.httpx.ConnectError('test network error')
    monkeypatch.setattr(vm.httpx,'post',unavailable)
    assert 'Groq is unavailable' in client.post('/api/preview',json={'text':'Unknown'}).json()['message']

def test_daily_briefing_matches_cash_flow_guardian(client):
    client.post('/api/demo',json={})
    s=state(client)
    assert s['forecast']==s['cash']+s['upi']+s['expected']-s['due']
    for command in ('Daily briefing','Show cash forecast'):
        reply=client.post('/api/preview',json={'text':command}).json()
        assert reply['type']=='answer' and vm.money(s['forecast']) in reply['message']

def test_sarvam_audio_contract(client,monkeypatch):
    monkeypatch.setenv('SARVAM_API_KEY','unit-test-key')
    monkeypatch.setenv('SARVAM_STT_MODEL','test-stt')
    monkeypatch.setenv('SARVAM_TTS_MODEL','test-tts')
    monkeypatch.setenv('SARVAM_TTS_SPEAKER','test-speaker')

    class SpeechClient:
        def __init__(self,**kwargs): pass
        async def __aenter__(self): return self
        async def __aexit__(self,*args): pass
        async def post(self,url,*,headers,files,data):
            assert headers['api-subscription-key']=='unit-test-key'
            assert files['file']==('clip.webm',b'synthetic','audio/webm')
            assert data=={'model':'test-stt','mode':'transcribe','language_code':'mr-IN'}
            return vm.httpx.Response(200,request=vm.httpx.Request('POST',url),json={'transcript':'जतन करा'})

    def synthesize(url,**kwargs):
        assert kwargs['json']=={'text':'व्यवहार नोंदवला','language_code':'mr-IN',
                                'model':'test-tts','speaker':'test-speaker','output_audio_codec':'wav'}
        return vm.httpx.Response(200,request=vm.httpx.Request('POST',url),json={'audios':['dGVzdA==']})

    monkeypatch.setattr(vm.httpx,'AsyncClient',SpeechClient)
    monkeypatch.setattr(vm.httpx,'post',synthesize)
    response=client.post('/api/transcribe',data={'language':'mr-IN'},
                         files={'audio':('clip.webm',b'synthetic','audio/webm')})
    assert response.json()=={'text':'जतन करा'}
    assert client.post('/api/speak',json={'text':'व्यवहार नोंदवला','language':'mr-IN'}).json()=={'audio':'dGVzdA=='}

def test_groq_transcribes_without_sarvam_and_filters_silence(client,monkeypatch):
    monkeypatch.setenv('GROQ_API_KEY','unit-test-key')
    results=iter([
        {'text':'Sold two Biscuit.', 'segments':[{'no_speech_prob':0.01}]},
        {'text':'Confirm.', 'segments':[{'no_speech_prob':0.95}]},
    ])

    class SpeechClient:
        def __init__(self,**kwargs): pass
        async def __aenter__(self): return self
        async def __aexit__(self,*args): pass
        async def post(self,url,*,headers,files,data):
            assert url=='https://api.groq.com/openai/v1/audio/transcriptions'
            assert headers=={'Authorization':'Bearer unit-test-key'}
            assert files['file']==('clip.webm',b'synthetic','audio/webm')
            assert data['language']=='en' and data['model']=='whisper-large-v3'
            return vm.httpx.Response(200,request=vm.httpx.Request('POST',url),json=next(results))

    monkeypatch.setattr(vm.httpx,'AsyncClient',SpeechClient)
    for expected in (200,422):
        response=client.post('/api/transcribe',data={'language':'en-IN'},
                             files={'audio':('clip.webm',b'synthetic','audio/webm')})
        assert response.status_code==expected
    assert not state(client)['transactions']

def test_local_api_setup_uses_entered_credentials_and_returns_status_only(client,monkeypatch):
    url='http://127.0.0.1:8013/api/config'
    local={'Origin':'http://127.0.0.1:8013'}
    body={'sarvam_key':'sample-sarvam-key'}
    assert client.post(url,json=body).status_code==403
    assert client.post(url,json=body,headers={'Origin':'https://elsewhere.example'}).status_code==403
    assert client.post(url,json=body,headers=local).json()=={'sarvam':True,'groq':False}

    def synthesize(url,**kwargs):
        assert kwargs['headers']['api-subscription-key']=='sample-sarvam-key'
        return vm.httpx.Response(200,request=vm.httpx.Request('POST',url),json={'audios':['dGVzdA==']})

    monkeypatch.setattr(vm.httpx,'post',synthesize)
    assert client.post('/api/speak',json={'text':'Test'}).status_code==200
    invalid=client.post(url,json={'groq_key':'sample-groq-key','groq_model':'invalid model'},headers=local)
    assert invalid.status_code==400 and 'sample-groq-key' not in invalid.text
    monkeypatch.delenv('GROQ_MODEL',raising=False)
    groq={'groq_key':'sample-groq-key'}
    assert client.post(url,json=groq,headers=local).json()=={'sarvam':True,'groq':True}
    assert vm.groq_credentials()==('sample-groq-key','openai/gpt-oss-20b')
    assert client.post(url,json={'clear':'all'},headers=local).json()=={'sarvam':False,'groq':False}
