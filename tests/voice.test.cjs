const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const source = readFileSync('static/app.js', 'utf8');

function browser({loseResponse=true}={}) {
  const elements = new Map();
  const requests = [];
  const knownAction = { kind: 'sale', amount: '30', payment: 'credit', person: 'Ramesh' };
  let loseCommitResponse = loseResponse;
  let sequence = 0;
  const get = id => {
    if (!elements.has(id)) elements.set(id, {
      value: '', textContent: '', disabled: false, open: false,
      classList: { add() {}, remove() {} }, setAttribute() {},
      addEventListener() {}, showModal() { this.open = true; }, close() { this.open = false; }
    });
    return elements.get(id);
  };
  const context = {
    document: { querySelector: get, querySelectorAll: () => [] },
    window: { addEventListener() {} },
    navigator: {},
    crypto: { randomUUID: () => String(++sequence) },
    AbortSignal, AbortController, Blob, FormData,
    clearInterval,
    fetch: async (url, options) => {
      const payload = typeof options.body === 'string' ? JSON.parse(options.body) : options.body;
      requests.push({ url, payload });
      if (url.endsWith('/commit') && loseCommitResponse) {
        loseCommitResponse = false;
        throw new Error('Network response lost');
      }
      return { ok: true, json: async () => url.endsWith('/preview')
        ? { type: 'draft', engine: 'local rules', actions: [knownAction] }
        : url.endsWith('/transcribe') ? { text: 'Sold three Biscuit for thirty cash' }
        : { ids: [1], message: 'Transaction saved.' } };
    }
  };
  runInNewContext(source.slice(0, source.indexOf('(async()=>{try{C=await')) +
    '\nglobalThis.voice = { record, voiceReply, review, selectVoice: () => { activePage = "voice"; }, enableSarvam: () => { C.sarvam = true; } };', context);
  return { context, get, requests };
}

test('speech recognition opens a draft, correction requires another confirmation, retry keeps request ID', async () => {
  const { context, get, requests } = browser();
  let count=0;
  context.window.SpeechRecognition = class {
    start() {
      if(count++===0)this.onresult({ results: [[{ transcript: 'Sold three Biscuit for thirty cash' }]] });
      this.onend();
    }
  };
  context.setTimeout = () => 0;
  context.clearTimeout = () => {};
  context.voice.selectVoice();
  await context.voice.record();
  assert.equal(get('#confirm-dialog').open, true);
  assert.equal(requests[0].url, '/api/preview');
  await context.voice.voiceReply('Correct: Sold two Biscuit for thirty to Ramesh on credit');
  assert.equal(requests.filter(request => request.url === '/api/commit').length, 0);
  await context.voice.voiceReply('पुष्टि करें।');
  assert.match(get('#confirm-status').textContent, /Network response lost/);
  await context.voice.voiceReply('Confirm');
  const commits = requests.filter(request => request.url === '/api/commit');
  assert.deepEqual(commits[0].payload, commits[1].payload);
  assert.equal(get('#confirm-dialog').open, false);
});

test('permission denial leaves no draft and presents recovery feedback', async () => {
  const { context, get, requests } = browser();
  context.window.SpeechRecognition = class {
    start() { throw Object.assign(new Error('Denied'), { name: 'NotAllowedError' }); }
  };
  context.clearTimeout = () => {};
  await context.voice.record();
  assert.match(get('#mic-status').textContent, /permission was denied/);
  assert.equal(requests.length, 0);
});

test('the mic reads both drafts and saves only after hands-free correction and confirmation', async () => {
  const { context, get, requests } = browser({loseResponse:false});
  let listens=0;
  const readbacks=[];
  context.setTimeout=()=>0;
  context.clearTimeout=()=>{};
  context.SpeechSynthesisUtterance=class { constructor(text){this.text=text;} };
  context.speechSynthesis=context.window.speechSynthesis={
    cancel(){},
    speak(utterance){readbacks.push(utterance);}
  };
  context.window.SpeechRecognition=class {
    start(){
      const transcript=['Sold three Biscuit for thirty cash',
        'Correct: Sold two Biscuit for twenty cash','Haan, save karo.'][listens++];
      this.onresult({results:[[{transcript}]]});
      this.onend();
    }
  };
  context.voice.selectVoice();
  const completion=context.voice.record();
  await new Promise(resolve=>setImmediate(resolve));
  assert.match(readbacks[0].text,/Say Confirm to save/);
  assert.equal(listens,1);
  assert.equal(requests.some(request=>request.url.endsWith('/commit')),false);
  readbacks[0].onend();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(listens,2);
  assert.match(requests.filter(request=>request.url.endsWith('/preview'))[1].payload.text,/Sold two/);
  assert.equal(requests.some(request=>request.url.endsWith('/commit')),false);
  readbacks[1].onend();
  await completion;
  assert.equal(listens,3);
  assert.equal(requests.filter(request=>request.url.endsWith('/commit')).length,1);
  assert.equal(get('#confirm-dialog').open,false);
});

test('recorded microphone clip uploads once and releases the microphone', async () => {
  const { context, get, requests } = browser();
  let stopped = false;
  let captures=0;
  context.navigator.mediaDevices = {
    getUserMedia: async () => {
      if(captures++)throw Error('Test finished recording the initial command.');
      return { getTracks: () => [{ stop() { stopped = true; } }] };
    }
  };
  context.setTimeout = () => 0;
  context.clearTimeout = () => {};
  context.MediaRecorder = context.window.MediaRecorder = class {
    mimeType = 'audio/webm';
    start() { this.state = 'recording'; }
    stop() {
      this.state = 'inactive';
      this.ondataavailable({ data: new Blob(['synthetic recording'], { type: this.mimeType }) });
      this.onstop();
    }
  };
  context.voice.enableSarvam();
  context.voice.selectVoice();
  const capture = context.voice.record();
  await new Promise(resolve => setImmediate(resolve));
  await context.voice.record();
  await capture;
  const uploads = requests.filter(request => request.url === '/api/transcribe');
  assert.equal(uploads.length, 1);
  assert.equal(uploads[0].payload.get('audio').type, 'audio/webm');
  assert.equal(stopped, true);
  assert.equal(get('#confirm-dialog').open, true);
});
