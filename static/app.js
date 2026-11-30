'use strict';
const hindi={
  "Switch to recorded microphone": "रिकॉर्डिंग वाला माइक्रोफ़ोन इस्तेमाल करें",
  "Groq microphone transcription · playback uses your browser voice.": "माइक्रोफ़ोन की आवाज़ Groq लिखता है। जवाब ब्राउज़र की आवाज़ में सुनाई देता है।",
  "Read the draft on screen. Listening for confirmation or a correction…": "एंट्री स्क्रीन पर देखें। पुष्टि या सुधार सुन रहे हैं…",
  "Listening… pause when finished.": "सुन रहे हैं… बोलने के बाद रुकें।",
  "Reading the draft…": "एंट्री पढ़ रहे हैं…",
  "Listening for confirmation or a correction…": "पुष्टि या सुधार सुन रहे हैं…",
  "Say Confirm to save, Cancel to discard, or say the full corrected transaction.": "सेव करने के लिए पुष्टि करें बोलें। हटाने के लिए रद्द करें बोलें, या पूरा सही लेनदेन बोलें।",
  "Audio playback unavailable. Use Respond by voice or the review buttons.": "आवाज़ नहीं चल सकी। बोलकर जवाब दें या नीचे दिए बटन इस्तेमाल करें।",
  "API setup": "API सेटअप",
  "Add either provider or both. Keys entered here are cleared when the server restarts.": "एक या दोनों सेवाएँ जोड़ें। सर्वर फिर चालू होने पर यहाँ दर्ज की गई कुंजियाँ हट जाती हैं।",
  "Sarvam API key": "Sarvam API कुंजी",
  "Groq API key": "Groq API कुंजी",
  "Groq model ID (optional)": "Groq मॉडल ID (वैकल्पिक)",
  "Leave the Groq model blank to use the default. Configured means a key is present.": "डिफ़ॉल्ट Groq मॉडल के लिए यह फ़ील्ड खाली छोड़ दें। सेट है का मतलब है कि कुंजी मौजूद है।",
  "Configured": "सेट है",
  "Missing": "सेट नहीं है",
  "Clear entered keys": "दर्ज कुंजियाँ हटाएँ",
  "Apply settings": "सेटिंग लागू करें",
  "Settings applied.": "सेटिंग लागू हो गई।",
  "Entered keys cleared.": "दर्ज कुंजियाँ हटा दी गईं।",
  "Enter at least one API key.": "कम से कम एक API कुंजी दर्ज करें।",
  "Enter a Groq API key and a valid model ID.": "Groq API कुंजी और सही मॉडल ID दर्ज करें।",
  "Invalid API settings.": "API सेटिंग सही नहीं हैं।",
  "Open Vyapar Mitra on localhost to change API settings.": "API सेटिंग बदलने के लिए Vyapar Mitra को localhost पर खोलें।",
  "Business overview": "दुकान का हिसाब",
  "Voice assistant": "बोलकर दर्ज करें",
  "Transactions": "लेनदेन",
  "Inventory": "स्टॉक",
  "Khata & suppliers": "खाता और सप्लायर",
  "Business insights": "कारोबार की जानकारी",
  "Overview": "दुकान का हिसाब",
  "My shop": "मेरी दुकान",
  "BUSINESS WORKSPACE": "दुकान का बहीखाता",
  "WORKSPACE": "दुकान",
  "Local workspace": "स्थानीय बहीखाता",
  "UPI": "यूपीआई",
  "Sample workspace": "नमूना दुकान",
  "Fictional sample shop": "काल्पनिक नमूना दुकान",
  "Local database connected": "बहीखाता जुड़ा है",
  "Connecting…": "बहीखाता जुड़ रहा है…",
  "Loading your records…": "रिकॉर्ड खुल रहे हैं…",
  "Database unavailable": "बहीखाता उपलब्ध नहीं है",
  "New entry": "नई एंट्री",
  "BUSINESS RECORD": "बहीखाता",
  "New transaction": "नया लेनदेन",
  "Close": "बंद करें",
  "Transaction type": "लेनदेन का प्रकार",
  "Sale": "बिक्री",
  "Expense": "खर्च",
  "Purchase": "खरीद",
  "Stock purchase": "माल की खरीद",
  "Customer repayment": "ग्राहक से उधार वसूली",
  "Credit repayment": "उधार की वसूली",
  "Supplier payment": "सप्लायर को भुगतान",
  "Owner cash contribution": "मालिक की नकद पूँजी",
  "Owner contribution": "मालिक की पूँजी",
  "Payment method": "भुगतान का तरीका",
  "Cash": "नकद",
  "UPI / Bank": "यूपीआई / बैंक",
  "Credit / Udhaar": "उधार",
  "CASH": "नकद",
  "CREDIT": "उधार",
  "Total amount (₹)": "कुल रकम (₹)",
  "Customer / Supplier": "ग्राहक / सप्लायर",
  "Name, if applicable": "नाम, अगर लागू हो",
  "Product": "सामान",
  "No product / general sale": "बिना सामान के विवरण वाली बिक्री",
  "Quantity": "मात्रा",
  "Units": "इकाइयाँ",
  "Due date (credit only)": "देय तारीख (उधार के लिए)",
  "Note": "टिप्पणी",
  "Optional detail": "अतिरिक्त जानकारी",
  "Review this entry before saving. Credit does not count as cash received.": "दर्ज करने से पहले एंट्री जाँच लें। उधार की रकम नकद में नहीं जुड़ती।",
  "Cancel": "रद्द करें",
  "Review entry": "एंट्री जाँचें",
  "Add product": "सामान जोड़ें",
  "+ Add product": "+ सामान जोड़ें",
  "Product name": "सामान का नाम",
  "e.g. Biscuit": "जैसे बिस्कुट",
  "Selling price per unit (₹)": "प्रति इकाई बिक्री भाव (₹)",
  "Low stock threshold": "कम स्टॉक की सीमा",
  "New products start at zero stock. Record a stock purchase to add inventory and purchase cost.": "नए सामान का स्टॉक शून्य से शुरू होता है। स्टॉक और लागत जोड़ने के लिए खरीद दर्ज करें।",
  "Create product": "सामान जोड़ें",
  "REVIEW BEFORE SAVING": "दर्ज करने से पहले जाँचें",
  "Confirm transaction": "लेनदेन की पुष्टि करें",
  "Say “Confirm” to save, “Cancel” to discard, or say the full corrected transaction.": "दर्ज करने के लिए “पुष्टि करें”, हटाने के लिए “रद्द करें”, या पूरा सही लेनदेन बोलें।",
  "Respond by voice": "बोलकर जवाब दें",
  "Listen to draft": "एंट्री सुनें",
  "Confirm & save": "पुष्टि करके दर्ज करें",
  "Type / reference": "प्रकार / एंट्री नंबर",
  "Details": "विवरण",
  "Payment": "भुगतान",
  "Date": "तारीख",
  "Amount": "रकम",
  "No transactions yet. Add an entry or use voice.": "अभी कोई लेनदेन नहीं है। नई एंट्री बनाएँ या बोलकर दर्ज करें।",
  "Cash Flow Guardian": "आने वाले भुगतानों का हिसाब",
  "7 days": "7 दिन",
  "Projected liquid balance": "अनुमानित उपलब्ध रकम",
  "Recorded cash + UPI": "दर्ज नकद + यूपीआई",
  "Scheduled collections": "तारीख वाली अपेक्षित वसूली",
  "Supplier payments due": "सप्लायर को देय रकम",
  "Recorded balances cover scheduled supplier dues if collections arrive.": "वसूली समय पर आने पर सप्लायर की देय रकम चुकाई जा सकती है।",
  "Undated obligations and future sales are excluded.": "बिना तारीख वाली देनदारियाँ और आगे की बिक्री इसमें शामिल नहीं हैं।",
  "Start with a clean workspace.": "बहीखाता खाली है।",
  "For a quick walkthrough, load fictional shop records.": "डेमो देखने के लिए काल्पनिक दुकान का हिसाब खोलें।",
  "Load sample data": "नमूना डेटा भरें",
  "Sample workspace · All initial records are fictional. Use a separate empty database for real business data.": "नमूना दुकान। शुरुआती रिकॉर्ड काल्पनिक हैं। असली हिसाब के लिए अलग बहीखाता इस्तेमाल करें।",
  "SHOP LEDGER": "दुकान का बहीखाता",
  "Record a transaction": "लेनदेन दर्ज करें",
  "Speak a sale, a repayment or a question about your shop.": "बिक्री या वसूली बोलें, या अपनी दुकान का हिसाब पूछें।",
  "Start speaking": "बोलना शुरू करें",
  "Sales today": "आज की बिक्री",
  "Includes credit sales": "उधार की बिक्री भी शामिल है",
  "Recorded net profit": "दर्ज शुद्ध मुनाफ़ा",
  "Incomplete": "अधूरा",
  "Some sales lack cost data": "कुछ बिक्री की लागत दर्ज नहीं है",
  "Recorded product costs & expenses": "दर्ज लागत और खर्च के आधार पर",
  "Outstanding udhaar": "बाकी उधार",
  "Customer receivables": "ग्राहकों से लेने हैं",
  "Liquid balance": "उपलब्ध रकम",
  "Sales activity": "बिक्री का रुझान",
  "Last 7 days · recorded sales": "पिछले 7 दिन की दर्ज बिक्री",
  "Recent transactions": "हाल के लेनदेन",
  "View all": "सभी देखें",
  "Speak to your ledger": "बोलकर हिसाब लिखें",
  "Speak a transaction or ask about your business.": "लेनदेन बोलें या दुकान का हिसाब पूछें।",
  "Start or stop recording": "रिकॉर्डिंग शुरू या बंद करें",
  "Tap to speak": "बोलने के लिए दबाएँ",
  "Your command · Wispr Flow compatible": "आपका वाक्य · Wispr Flow से भी लिखें",
  "Voice language": "बोलने की भाषा",
  "Review transcript": "लिखा हुआ वाक्य जाँचें",
  "Use browser microphone": "ब्राउज़र का माइक्रोफ़ोन इस्तेमाल करें",
  "Switch to Sarvam microphone": "Sarvam माइक्रोफ़ोन इस्तेमाल करें",
  "Sarvam speech configured.": "Sarvam चालू है।",
  "Sarvam is not configured. Browser speech is used where supported.": "Sarvam सेट नहीं है। सुविधा होने पर ब्राउज़र आवाज़ पहचानेगा।",
  "Groq draft extraction configured.": "Groq चालू है।",
  "Groq is not configured. Local command patterns are limited.": "Groq सेट नहीं है। कुछ उदाहरण स्थानीय रूप से काम करते हैं।",
  "Dictate into the field using Wispr Flow if installed.": "Wispr Flow इंस्टॉल है तो इस खाने में बोलकर लिख सकते हैं।",
  "Example commands": "बोलकर देखें",
  "Product sale examples need an existing product and enough stock; repayments need outstanding credit.": "बिक्री के लिए सामान और पर्याप्त स्टॉक चाहिए। वसूली के लिए उधार बाकी होना चाहिए।",
  "Transaction journal": "लेनदेन का बहीखाता",
  "Filter transaction type": "लेनदेन के प्रकार से छाँटें",
  "All types": "सभी प्रकार",
  "Export CSV": "CSV डाउनलोड करें",
  "Latest 200 entries. Financial journal is append-only in this MVP.": "पिछली 200 एंट्री। दर्ज लेनदेन बदले नहीं जा सकते।",
  "Product catalog": "सामान की सूची",
  "Stock and recorded weighted-average purchase cost.": "मौजूदा स्टॉक और दर्ज औसत खरीद लागत।",
  "Stock": "स्टॉक",
  "Unit cost": "प्रति इकाई लागत",
  "Sale price": "बिक्री भाव",
  "Status": "स्थिति",
  "Low stock": "कम स्टॉक",
  "In stock": "स्टॉक में है",
  "No products. Create a product, then record a purchase.": "अभी कोई सामान नहीं है। सामान जोड़कर खरीद दर्ज करें।",
  "Name": "नाम",
  "Overdue": "देय तारीख निकल गई",
  "Due in 7 days*": "7 दिन में देय*",
  "Undated": "बिना तारीख",
  "Balance": "बाकी रकम",
  "No accounts yet. Record a credit sale or credit purchase.": "अभी कोई खाता नहीं है। उधार की बिक्री या खरीद दर्ज करें।",
  "Total customer credit": "ग्राहकों का कुल उधार",
  "Money customers owe you": "ग्राहकों से लेने हैं",
  "Total supplier payable": "सप्लायर की कुल देनदारी",
  "Money you owe suppliers": "सप्लायर को देने हैं",
  "Customer khata": "ग्राहकों का खाता",
  "Supplier accounts": "सप्लायर के खाते",
  "*Includes overdue balances. Repayments allocated to oldest due date first.": "*इसमें बकाया भी शामिल है। चुकाई गई रकम सबसे पुरानी देय तारीख में पहले जुड़ती है।",
  "Today's action list": "आज ध्यान देने वाली बातें",
  "Low-stock products": "कम स्टॉक वाला सामान",
  "Overdue customer credit": "ग्राहकों से बकाया वसूली",
  "Daily briefing": "आज का सारांश",
  "What-if margin simulator": "मुनाफ़े का अनुमान लगाएँ",
  "Estimate only": "सिर्फ़ अनुमान",
  "Purchase cost per unit (₹)": "प्रति इकाई खरीद लागत (₹)",
  "Expected quantity": "अनुमानित मात्रा",
  "Estimated revenue": "अनुमानित बिक्री",
  "Estimated gross profit": "अनुमानित सकल मुनाफ़ा",
  "Excludes overheads, taxes and changes in demand. Not a forecast.": "इसमें बाकी खर्च, कर और माँग में बदलाव शामिल नहीं हैं।",
  "Invalid input": "सही संख्या भरें",
  "Saving…": "दर्ज हो रहा है…",
  "Speak or enter a command first.": "पहले बोलें या वाक्य लिखें।",
  "Checking transcript…": "वाक्य जाँचा जा रहा है…",
  "Checking the corrected transaction…": "सुधारी गई एंट्री जाँची जा रही है…",
  "Listening… tap again to stop.": "सुन रहे हैं… रोकने के लिए फिर दबाएँ।",
  "Listening…": "सुन रहे हैं…",
  "Transcribing…": "आवाज़ लिखी जा रही है…",
  "Opening microphone…": "माइक्रोफ़ोन चालू हो रहा है…",
  "No audio recorded. Try again.": "आवाज़ रिकॉर्ड नहीं हुई। फिर कोशिश करें।",
  "No speech detected. Try again.": "कोई आवाज़ सुनाई नहीं दी। फिर कोशिश करें।",
  "Microphone permission was denied. Allow microphone access or use dictation.": "माइक्रोफ़ोन की अनुमति नहीं मिली। अनुमति दें या बोलकर टेक्स्ट लिखने की सुविधा इस्तेमाल करें।",
  "Browser speech is unavailable. Use Wispr Flow or type the command.": "ब्राउज़र आवाज़ नहीं पहचान सकता। Wispr Flow इस्तेमाल करें या वाक्य लिखें।",
  "Recording stopped unexpectedly.": "रिकॉर्डिंग अचानक बंद हुई।",
  "Transcription failed.": "आवाज़ लिखी नहीं जा सकी।",
  "Tap to speak again": "फिर से बोलने के लिए दबाएँ",
  "Sample business loaded.": "नमूना दुकान तैयार है।",
  "Manual entry": "हाथ से दर्ज एंट्री",
  "Request failed": "जानकारी नहीं मिल सकी",
  "Product created. Record a purchase to add stock.": "सामान जुड़ गया। स्टॉक जोड़ने के लिए खरीद दर्ज करें।",
  "Tap Respond by voice and say confirm, or say the full corrected transaction.": "बोलकर जवाब दें दबाएँ और “पुष्टि करें” बोलें, या पूरा सही लेनदेन बोलें।",
  "The displayed draft is unchanged.": "दिख रही एंट्री में कोई बदलाव नहीं हुआ।",
  "You can retry this same draft.": "इसी एंट्री को फिर से दर्ज करने की कोशिश करें।",
  "Reload to see updated balances.": "नया हिसाब देखने के लिए पेज फिर खोलें।",
  "Draft from": "वाक्य से बनी एंट्री",
  "Transaction saved.": "लेनदेन दर्ज हो गया।",
  "rupees": "रुपये",
  "units": "इकाइयाँ",
  "units of": "इकाइयाँ",
  "Due": "देय",
  "left": "बाकी",
  "local rules": "स्थानीय नियम"
};
let uiLanguage='en';
try{if(window.localStorage?.getItem('vm-ui-language')==='hi')uiLanguage='hi';}catch{}
const t=key=>uiLanguage==='hi'?(hindi[key]??key):key;
const locale=()=>uiLanguage==='hi'?'hi-IN':'en-IN';
const $=s=>document.querySelector(s), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format((n||0)/100);
const labelKeys={sale:'Sale',expense:'Expense',purchase:'Purchase',collection:'Credit repayment',supplier_payment:'Supplier payment',opening_cash:'Owner contribution'};
const mic='<svg class="mic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8"/></svg>';
let S=null,C={},draft=null,requestId=null,activePage='home',lastCommand='',answer='',pendingCommit=false;
function notify(text,error=false){const n=$('#notice');n.textContent=text;n.className=error?'error':'';n.hidden=false;}
async function api(path,body){const opt=body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)};const r=await fetch('/api/'+path,{...opt,signal:AbortSignal.timeout(40000)});const data=await r.json().catch(()=>({}));if(!r.ok){let d=data.detail;throw Error(Array.isArray(d)?d.map(x=>x.msg).join('; '):d||t("Request failed"));}return data;}
async function refresh(){S=await api('state');$('#connection').textContent=t("Local database connected");render();}
const metric=(label,value,sub,cl='')=>`<div class="card metric"><div class="label">${label}</div><div class="value ${cl}">${value}</div><div class="muted">${sub}</div></div>`;
function empty(t){return `<div class="empty">${esc(t)}</div>`;}
function txTable(tx){return tx.length?`<div class="table-wrap"><table><thead><tr><th>${t("Type / reference")}</th><th>${t("Details")}</th><th>${t("Payment")}</th><th>${t("Date")}</th><th>${t("Amount")}</th></tr></thead><tbody>${tx.map(txn=>`<tr><td><strong>${t(labelKeys[txn.kind])}</strong><div class="muted">#VM-${txn.id}</div></td><td>${esc([txn.person_name,txn.product_name,txn.qty?`${txn.qty} ${t("units")}`:null,txn.note].filter(Boolean).join(' · ')||'—')}</td><td><span class="pill ${txn.payment==='credit'?'warn':''}">${esc(t(txn.payment.toUpperCase()))}</span></td><td>${esc(txn.day)}</td><td><strong>${fmt(txn.amount)}</strong></td></tr>`).join('')}</tbody></table></div>`:empty(t("No transactions yet. Add an entry or use voice."));}
function forecastCard(){return `<section class="card"><div class="card-head"><h2>${t("Cash Flow Guardian")}</h2><span class="pill">${t("7 days")}</span></div><div class="muted">${t("Projected liquid balance")}</div><div class="forecast ${S.forecast<0?'negative':'positive'}">${fmt(S.forecast)}</div><div class="line-item"><span>${t("Recorded cash + UPI")}</span><strong>${fmt(S.cash+S.upi)}</strong></div><div class="line-item"><span>${t("Scheduled collections")}</span><strong>${fmt(S.expected)}</strong></div><div class="line-item"><span>${t("Supplier payments due")}</span><strong>${fmt(S.due)}</strong></div><div class="alert">${S.forecast<0?(uiLanguage==='hi'?`संभावित कमी ${fmt(-S.forecast)}। वसूली और सप्लायर की देय तारीखें देखें।`:`Potential shortfall of ${fmt(-S.forecast)}. Review collections and supplier due dates.`):t("Recorded balances cover scheduled supplier dues if collections arrive.") } ${t("Undated obligations and future sales are excluded.")}</div></section>`;}
function home(){const max=Math.max(1,...S.trend.map(t=>t.sales));return `${!S.transactions.length&&!S.products.length?`<div class="banner"><div><strong>${t("Start with a clean workspace.")}</strong><br>${t("For a quick walkthrough, load fictional shop records.")}</div><button class="button secondary" id="demo">${t("Load sample data")}</button></div>`:S.demo?`<div class="banner">${t("Sample workspace · All initial records are fictional. Use a separate empty database for real business data.")}</div>`:''}<section class="hero"><div><div class="eyebrow">${t("SHOP LEDGER")}</div><h2>${t("Record a transaction")}</h2><p>${t("Speak a sale, a repayment or a question about your shop.")}</p></div><a class="button" href="#voice">${mic} ${t("Start speaking")}</a></section><div class="metrics">${metric(t("Sales today"),fmt(S.sales),t("Includes credit sales"))}${metric(t("Recorded net profit"),S.net_profit===null?t("Incomplete"):fmt(S.net_profit),S.net_profit===null?t("Some sales lack cost data"):t("Recorded product costs & expenses"),S.net_profit!==null&&S.net_profit<0?'negative':'')}${metric(t("Outstanding udhaar"),fmt(S.receivables),t("Customer receivables"))}${metric(t("Liquid balance"),fmt(S.cash+S.upi),t("Recorded cash + UPI"))}</div><div class="two-col"><section class="card"><div class="card-head"><div><h2>${t("Sales activity")}</h2><div class="muted">${t("Last 7 days · recorded sales")}</div></div><span class="pill">INR</span></div><div class="chart">${S.trend.map(t=>`<div class="bar-col"><div class="bar-track"><div class="bar" style="height:${Math.max(1,t.sales/max*100)}%" title="${fmt(t.sales)}" aria-label="${fmt(t.sales)}"></div></div><span>${esc(new Date(t.day+'T12:00:00').toLocaleDateString(locale(),{weekday:'short'}))}</span></div>`).join('')}</div></section>${forecastCard()}</div><section class="card"><div class="card-head"><h2>${t("Recent transactions")}</h2><a class="button secondary" href="#ledger">${t("View all")}</a></div>${txTable(S.transactions.slice(0,6))}</section>`;}
const hindiCommands=['आज 500 की नकद बिक्री हुई','रमेश को 500 का उधार दिया','रमेश ने 200 वापस दिए नकद','5 बिस्कुट 50 रुपये नकद बिक्री','बिजली खर्च 800 रुपये नकद','आज कितना मुनाफा हुआ?','कितना उधार बाकी है?','आने वाले भुगतानों का हिसाब?','आज का सारांश'];
const sampleCommands=['Aaj 2500 ki cash sale hui','Ramesh ko 500 ka udhaar diya','Ramesh ne 200 wapas diye cash','Sold 5 Biscuit for 50 cash','Bijli bill 800 rupees','Aaj kitna profit hua?','Kiska kitna udhaar baaki hai?','Show cash forecast','Daily briefing'];
function voice(){return `<div class="voice-layout"><section class="card voice-card"><h2 style="margin-top:8px;font-size:22px">${t("Speak to your ledger")}</h2><p class="muted">${t("Speak a transaction or ask about your business.")}</p><button id="mic" class="mic-button" aria-label="${t("Start or stop recording")}" aria-pressed="false">${mic}</button><div id="mic-status" class="muted" role="status">${t("Tap to speak")}</div><label for="command" style="margin-top:20px">${t("Your command · Wispr Flow compatible")}</label><textarea id="command" maxlength="1200" placeholder="${uiLanguage==='hi'?'आज 500 की नकद बिक्री हुई…':'Sold 5 Biscuit for 50 cash…'}">${esc(lastCommand)}</textarea><div class="voice-actions"><select id="language" aria-label="${t("Voice language")}"><option value="hi-IN">हिन्दी / Hinglish</option><option value="mr-IN">मराठी</option><option value="en-IN">English</option></select><button id="analyze" class="button">${t("Review transcript")}</button></div><div id="answer" class="answer" ${answer?'':'hidden'}>${esc(answer)}</div>${(C.sarvam||C.groq)&&(window.SpeechRecognition||window.webkitSpeechRecognition)?`<button class="button secondary browser-mic" id="browser-mic">${t(browserPreferred?'Switch to recorded microphone':'Use browser microphone')}</button>`:''}<div class="footnote">${C.sarvam?t("Sarvam speech configured."):C.groq?t("Groq microphone transcription · playback uses your browser voice."):t("Sarvam is not configured. Browser speech is used where supported.")} ${C.groq?t("Groq draft extraction configured."):t("Groq is not configured. Local command patterns are limited.")} ${t("Dictate into the field using Wispr Flow if installed.")}</div></section><section class="card"><div class="card-head"><h2>${t("Example commands")}</h2></div>${(uiLanguage==='hi'?hindiCommands:sampleCommands).map(x=>`<button class="sample" data-sample="${esc(x)}">${esc(x)} <span style="float:right">↗</span></button>`).join('')}<p class="footnote">${t("Product sale examples need an existing product and enough stock; repayments need outstanding credit.")}</p></section></div>`;}
function ledger(){return `<section class="card"><div class="card-head"><h2>${t("Transaction journal")}</h2><div class="toolbar"><select id="kind-filter" class="filter" aria-label="${t("Filter transaction type")}"><option value="">${t("All types")}</option>${Object.entries(labelKeys).map(([k,v])=>`<option value="${k}">${t(v)}</option>`).join('')}</select><button class="button secondary" id="export">${t("Export CSV")}</button></div></div><div id="ledger-table">${txTable(S.transactions)}</div><p class="footnote">${t("Latest 200 entries. Financial journal is append-only in this MVP.")}</p></section>`;}
function inventory(){return `<section class="card"><div class="card-head"><div><h2>${t("Product catalog")}</h2><p class="muted">${t("Stock and recorded weighted-average purchase cost.")}</p></div><button class="button" id="add-product">${t("+ Add product")}</button></div>${S.products.length?`<div class="table-wrap"><table><thead><tr><th>${t("Product")}</th><th>${t("Stock")}</th><th>${t("Unit cost")}</th><th>${t("Sale price")}</th><th>${t("Status")}</th></tr></thead><tbody>${S.products.map(p=>`<tr><td><strong>${esc(p.name)}</strong></td><td>${p.stock}</td><td>${fmt(p.cost)}</td><td>${fmt(p.price)}</td><td><span class="pill ${p.stock<=p.reorder?'warn':''}">${p.stock<=p.reorder?t("Low stock"):t("In stock")}</span></td></tr>`).join('')}</tbody></table></div>`:empty(t("No products. Create a product, then record a purchase."))}</section>`;}
function personTable(list){return list.length?`<div class="table-wrap"><table><thead><tr><th>${t("Name")}</th><th>${t("Overdue")}</th><th>${t("Due in 7 days*")}</th><th>${t("Undated")}</th><th>${t("Balance")}</th></tr></thead><tbody>${list.map(p=>`<tr><td><strong>${esc(p.name)}</strong></td><td>${fmt(p.overdue)}</td><td>${fmt(p.due7)}</td><td>${fmt(p.undated)}</td><td><strong>${fmt(p.balance)}</strong></td></tr>`).join('')}</tbody></table></div>`:empty(t("No accounts yet. Record a credit sale or credit purchase."));}
function people(){return `<div class="metrics" style="grid-template-columns:repeat(2,minmax(0,1fr))">${metric(t("Total customer credit"),fmt(S.receivables),t("Money customers owe you"))}${metric(t("Total supplier payable"),fmt(S.payables),t("Money you owe suppliers"))}</div><section class="card"><div class="card-head"><h2>${t("Customer khata")}</h2></div>${personTable(S.customers)}</section><section class="card section-gap"><div class="card-head"><h2>${t("Supplier accounts")}</h2></div>${personTable(S.suppliers)}</section><p class="footnote">${t("*Includes overdue balances. Repayments allocated to oldest due date first.")}</p>`;}
function insights(){return `<div class="two-col">${forecastCard()}<section class="card"><div class="card-head"><h2>${t("Today's action list")}</h2></div><div class="line-item"><span>${t("Low-stock products")}</span><strong>${S.products.filter(p=>p.stock<=p.reorder).length}</strong></div>${S.products.filter(p=>p.stock<=p.reorder).map(p=>`<div class="line-item"><span>${esc(p.name)}</span><span class="pill warn">${p.stock} ${t("left")}</span></div>`).join('')}<div class="line-item"><span>${t("Overdue customer credit")}</span><strong>${fmt(S.customers.reduce((n,p)=>n+p.overdue,0))}</strong></div><button class="button secondary section-gap" id="briefing">${mic} ${t("Daily briefing")}</button></section></div><section class="card"><div class="card-head"><h2>${t("What-if margin simulator")}</h2><span class="pill">${t("Estimate only")}</span></div><div class="sim-grid"><label>${t("Purchase cost per unit (₹)")}<input type="number" min="0" step="0.01" id="sim-cost" value="7"></label><label>${t("Selling price per unit (₹)")}<input type="number" min="0" step="0.01" id="sim-price" value="10"></label><label>${t("Expected quantity")}<input type="number" min="0" step="1" id="sim-qty" value="100"></label></div><div class="line-item"><span>${t("Estimated revenue")}</span><strong id="sim-revenue"></strong></div><div class="line-item"><span>${t("Estimated gross profit")}</span><strong id="sim-profit"></strong></div><p class="footnote">${t("Excludes overheads, taxes and changes in demand. Not a forecast.")}</p></section>`;}
const pages={home:['Business overview',home],voice:['Voice assistant',voice],ledger:['Transactions',ledger],inventory:['Inventory',inventory],people:['Khata & suppliers',people],insights:['Business insights',insights]};
function render(){if(!S)return;$('#today').textContent=new Date(S.day+'T12:00:00').toLocaleDateString(locale(),{day:'numeric',month:'short',year:'numeric'});$('#workspace-label').textContent=t(S.demo?'Sample workspace':'Local workspace');const key=location.hash.slice(1);activePage=pages[key]?key:'home';const [title,view]=pages[activePage];$('#page-title').textContent=t(title);$('#demo-indicator').textContent=t('Fictional sample shop');$('#demo-indicator').hidden=!S.demo;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===activePage));$('#content').innerHTML=view();bindPage();}
function openEntry(){const f=$('#entry-form');f.reset();$('#entry-products').innerHTML=`<option value="">${t("No product / general sale")}</option>`+S.products.map(p=>`<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');$('#entry-dialog').showModal();}
function review(actions,source){draft=actions;requestId=crypto.randomUUID();$('#confirm-source').textContent=source;$('#confirm-items').innerHTML=actions.map(a=>`<div class="confirm-row"><strong><span>${esc(t(labelKeys[a.kind]))}</span><span>${fmt(Math.round(Number(a.amount)*100))}</span></strong><p>${esc([t(a.payment.toUpperCase()),a.person,a.product,a.qty?`${a.qty} ${t("units")}`:null,a.due?t("Due")+' '+a.due:null,a.note].filter(Boolean).join(' · '))}</p></div>`).join('');$('#confirm-status').textContent='';if(!reviewDialog.open)reviewDialog.showModal();}
function handleError(e){notify(t(e.message||String(e)),true);}
const reviewDialog=$('#confirm-dialog');
let playBriefing=false;
let language=uiLanguage==='hi'?'hi-IN':'en-IN', browserPreferred=false, capture=null, playback=null, speechVersion=0;
let finishSpeech=null;

function stopSpeaking(){
  speechVersion++;
  finishSpeech?.(false);
  playback?.pause();
  playback=null;
  window.speechSynthesis?.cancel();
}

async function say(text,waitForEnd=false){
  stopSpeaking();
  const version=speechVersion;
  const spokenLanguage=/[\u0900-\u097f]/.test(text)?(language==='mr-IN'?'mr-IN':'hi-IN'):'en-IN';
  if(C.sarvam&&(!waitForEnd||text.length<=1000)){
    try{
      const result=await api('speak',{text:text.slice(0,1000),language:spokenLanguage});
      if(version!==speechVersion)return;
      const audio=new Audio('data:audio/wav;base64,'+result.audio);
      playback=audio;
      if(!waitForEnd){
        await audio.play();
        return true;
      }
      if(await waitForSpeech(audio,()=>audio.play()))return version===speechVersion;
    }catch{ /* Use the browser voice when provider playback fails. */ }
  }
  if(version!==speechVersion)return false;
  if(window.speechSynthesis){
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=spokenLanguage;
    if(waitForEnd)return await waitForSpeech(utterance,()=>speechSynthesis.speak(utterance))&&version===speechVersion;
    speechSynthesis.speak(utterance);
    return true;
  }
  return false;
}

function waitForSpeech(player,start){
  return new Promise(resolve=>{
    const finish=completed=>{
      clearTimeout(timeout);
      clearTimeout(startTimeout);
      if(finishSpeech===finish)finishSpeech=null;
      player.onended=player.onend=player.onerror=player.onplaying=player.onstart=null;
      resolve(completed);
    };
    const stopTimeout=()=>{
      finish(false);
      player.pause?.();
      if(!player.pause)window.speechSynthesis?.cancel();
    };
    const timeout=setTimeout(stopTimeout,45000);
    const startTimeout=setTimeout(stopTimeout,3500);
    finishSpeech=finish;
    player.onplaying=player.onstart=()=>clearTimeout(startTimeout);
    player.onended=player.onend=()=>finish(true);
    player.onerror=()=>finish(false);
    Promise.resolve().then(()=>{if(finishSpeech===finish)return start();}).catch(()=>finish(false));
  });
}

function spokenDraft(){
  const details=draft.map(action=>[
    t(labelKeys[action.kind]),action.amount+' '+t('rupees'),t(action.payment.toUpperCase()),action.person,
    action.product? action.qty+' '+t('units of')+' '+action.product:null,
    action.due?t('Due')+' '+action.due:null
  ].filter(Boolean).join(', ')).join('. ');
  return details+'. '+t('Say Confirm to save, Cancel to discard, or say the full corrected transaction.');
}

async function save(){
  if(!draft||!reviewDialog.open||pendingCommit||$('#commit').disabled)return;
  stopSpeaking();
  pendingCommit=true;
  $('#commit').disabled=true;
  $('#voice-reply').disabled=true;
  $('#confirm-status').textContent=t("Saving…");
  try{
    const result=await api('commit',{request_id:requestId,confirmed:true,actions:draft});
    draft=null;
    reviewDialog.close();
    lastCommand='';
    answer=result.ids.length===1?t("Transaction saved."):uiLanguage==='hi'?`${result.ids.length} लेनदेन दर्ज हो गए।`:result.message;
    notify(answer);
    const count=result.ids.length;
    say(language==='hi-IN'?`${count} लेनदेन दर्ज किए गए।`:
      language==='mr-IN'?`${count} व्यवहार नोंदवले.`:result.message);
    try{await refresh();}
    catch{notify(answer+' '+t('Reload to see updated balances.'),true);}
  }catch(error){
    $('#confirm-status').textContent=error.message+' '+t('You can retry this same draft.');
  }finally{
    pendingCommit=false;
    $('#commit').disabled=false;
    $('#voice-reply').disabled=false;
  }
}

async function analyze(text=$('#command')?.value, previousDraft=null, handsFree=false){
  const button=$('#analyze');
  const commit=$('#commit');
  const reply=$('#voice-reply');
  if(button?.disabled||pendingCommit)return;
  lastCommand=text?.trim()||'';
  if(!lastCommand){notify(t("Speak or enter a command first."),true);return;}
  if(button){button.disabled=true;button.textContent=t("Checking transcript…");}
  if(previousDraft){commit.disabled=true;reply.disabled=true;}
  let nextDraft;
  try{
    const result=await api('preview',{text:lastCommand,language:uiLanguage});
    if(previousDraft ? !reviewDialog.open||draft!==previousDraft : activePage!=='voice')return;
    if(result.type==='draft'){
      answer='';
      review(result.actions,t('Draft from')+' '+t(result.engine)+' · '+lastCommand);
      if(handsFree)nextDraft=draft;
      else say(spokenDraft());
    }else if(previousDraft){
      $('#confirm-status').textContent=result.message+' '+t('The displayed draft is unchanged.');
      say(result.message);
    }else{
      answer=result.message;
      $('#answer').textContent=answer;
      $('#answer').hidden=false;
      say(answer);
    }
  }catch(error){
    if(previousDraft&&reviewDialog.open)$('#confirm-status').textContent=error.message;
    else handleError(error);
  }finally{
    if(button){button.disabled=false;button.textContent=t("Review transcript");}
    if(previousDraft){commit.disabled=false;reply.disabled=false;}
  }
  if(nextDraft){
    const status=$('#confirm-status');
    status.textContent=t('Reading the draft…');
    const speaking=say(spokenDraft(),true);
    const version=speechVersion;
    const played=await speaking;
    if(version!==speechVersion||draft!==nextDraft||!reviewDialog.open||pendingCommit||capture)return;
    await record('voice-reply', {readOnScreen:!played});
  }
}

function stopCapture(){
  if(!capture)return;
  const current=capture;
  capture=null;
  current.abort?.();
  current.status.textContent=current.id==='mic'?t("Tap to speak"):'';
  current.button.classList.remove('recording');
  current.button.setAttribute('aria-pressed','false');
}

function voiceReply(text,handsFree=false){
  const normalized=text.normalize('NFKC').toLowerCase().trim().replace(/[.!?।]+$/u,'').trim();
  if(['confirm','confirm and save','haan save karo','haan, save karo','हाँ सेव करो','हाँ, सेव करो','पुष्टि करें','कन्फर्म','सेव करें','जतन करा','पुष्टी करा'].includes(normalized)){
    return save();
  }
  if(['cancel','cancel draft','रद्द','रद्द करें','रद्द करा'].includes(normalized)){
    reviewDialog.close();
    return;
  }
  // A correction replaces the full draft and always requires fresh confirmation.
  $('#confirm-status').textContent=t("Checking the corrected transaction…");
  return analyze(text.replace(/^(?:correct(?:ion)?|replace)\s*[:,]?\s+/i,''),draft,handsFree);
}

async function transcribeClip(current){
  const source=await navigator.mediaDevices.getUserMedia({audio:true});
  let audioContext, silenceMonitor;
  try{
    if(capture!==current)return '';
    const recorder=new MediaRecorder(source);
    const chunks=[];
    let quietTimeout=false;
    const clip=await new Promise((resolve,reject)=>{
      recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
      recorder.onerror=()=>reject(Error(t("Recording stopped unexpectedly.")));
      recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType}));
      current.stop=()=>{if(recorder.state==='recording')recorder.stop();};
      current.abort=current.stop;
      recorder.start();
      current.status.textContent=current.id==='voice-reply'
        ?t(current.readOnScreen?'Read the draft on screen. Listening for confirmation or a correction…':'Listening for confirmation or a correction…')
        :t("Listening… pause when finished.");
      current.button.classList.add('recording');
      current.button.setAttribute('aria-pressed','true');
      current.timer=setTimeout(current.stop,current.id==='voice-reply'?12000:25000);
      const AudioContext=window.AudioContext||window.webkitAudioContext;
      if(!AudioContext)return;
      try{
        audioContext=new AudioContext();
        const analyser=audioContext.createAnalyser();
        audioContext.createMediaStreamSource(source).connect(analyser);
        audioContext.resume().catch(()=>{});
        const samples=new Float32Array(analyser.fftSize);
        const started=performance.now();
        let voicedFrames=0, lastVoice=0;
        silenceMonitor=setInterval(()=>{
          if(audioContext.state!=='running')return;
          analyser.getFloatTimeDomainData(samples);
          const rms=Math.sqrt(samples.reduce((sum,value)=>sum+value*value,0)/samples.length);
          const now=performance.now();
          if(rms>0.007){
            voicedFrames++;
            lastVoice=now;
          }else if(voicedFrames>=2&&now-lastVoice>1200){
            current.stop?.();
          }else if(voicedFrames<2&&now-started>7500){
            quietTimeout=true;
            current.stop?.();
          }
        },60);
      }catch{ /* The stop button and recording limit still apply. */ }
    });
    clearInterval(silenceMonitor);
    if(capture!==current)return '';
    if(quietTimeout)throw Error(t("No speech detected. Try again."));
    if(!clip.size)throw Error(t("No audio recorded. Try again."));
    current.status.textContent=t("Transcribing…");
    source.getTracks().forEach(track=>track.stop());
    const data=new FormData();
    data.append('audio',clip,clip.type.includes('mp4')?'voice.mp4':clip.type.includes('ogg')?'voice.ogg':'voice.webm');
    data.append('language',language==='hi-IN'?'unknown':language);
    const controller=new AbortController();
    current.abort=()=>controller.abort();
    const response=await fetch('/api/transcribe',{method:'POST',body:data,signal:AbortSignal.any([controller.signal,AbortSignal.timeout(40000)])});
    const payload=await response.json();
    if(!response.ok)throw Error(typeof payload.detail==='string'?payload.detail:t("Transcription failed."));
    return payload.text;
  }finally{
    clearInterval(silenceMonitor);
    clearTimeout(current.timer);
    audioContext?.close().catch(()=>{});
    source.getTracks().forEach(track=>track.stop());
  }
}

function recognize(current){
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition)throw Error(t("Browser speech is unavailable. Use Wispr Flow or type the command."));
  return new Promise((resolve,reject)=>{
    const recognition=new Recognition();
    let transcript='';
    recognition.lang=language;
    recognition.onresult=event=>{transcript=event.results[0][0].transcript;};
    recognition.onerror=event=>reject(Error('Browser speech: '+event.error+'. Check permissions or use dictation.'));
    recognition.onend=()=>resolve(transcript);
    current.stop=()=>recognition.stop();
    current.abort=()=>recognition.abort();
    recognition.start();
    current.status.textContent=current.id==='voice-reply'?t(current.readOnScreen?'Read the draft on screen. Listening for confirmation or a correction…':'Listening for confirmation or a correction…'):t("Listening…");
    current.button.classList.add('recording');
    current.button.setAttribute('aria-pressed','true');
    current.timer=setTimeout(current.stop,current.id==='voice-reply'?12000:25000);
  }).finally(()=>clearTimeout(current.timer));
}

async function record(id='mic',{readOnScreen=false}={}){
  if(capture){if(capture.id===id){capture.stop?.();capture.stop=null;}return;}
  stopSpeaking();
  const current={id,readOnScreen,button:$('#'+id),status:$(id==='mic'?'#mic-status':'#confirm-status')};
  capture=current;
  current.status.textContent=t("Opening microphone…");
  let transcript;
  try{
    const useRecorder=(C.sarvam||C.groq)&&!browserPreferred&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder;
    transcript=useRecorder?await transcribeClip(current):await recognize(current);
    if(capture!==current)return;
    if(!transcript?.trim())throw Error(t("No speech detected. Try again."));
  }catch(error){
    if(capture!==current)return;
    current.status.textContent=error.name==='NotAllowedError'
      ?t("Microphone permission was denied. Allow microphone access or use dictation.")
      :error.message;
    return;
  }finally{
    if(capture===current){
      capture=null;
      current.button.classList.remove('recording');
      current.button.setAttribute('aria-pressed','false');
    }
  }
  if(id==='voice-reply'){
    if(reviewDialog.open)await voiceReply(transcript,true);
  }else if(activePage==='voice'){
    $('#command').value=transcript;
    current.status.textContent=t("Tap to speak again");
    await analyze(transcript,null,true);
  }
}
function csvField(v){let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
function exportCsv(){const cols=['id','day','kind','amount_rupees','payment','person_name','product_name','qty','note','due'];const lines=[cols.join(','),...S.transactions.map(t=>cols.map(k=>csvField(k==='amount_rupees'?(t.amount/100).toFixed(2):t[k])).join(','))];const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='vyapar-transactions-'+S.day+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);}
function bindPage(){const on=(id,fn)=>{const e=$(id);if(e)e.onclick=fn;};on('#demo',async()=>{try{await api('demo',{});await refresh();notify(t("Sample business loaded."));}catch(e){handleError(e);}});on('#mic',()=>record());on('#browser-mic',()=>{browserPreferred=!browserPreferred;$('#browser-mic').textContent=browserPreferred?t("Switch to recorded microphone"):t("Use browser microphone");record();});on('#analyze',()=>analyze());if($('#language')){$('#language').value=language;$('#language').onchange=e=>{language=e.target.value;};}on('#export',exportCsv);on('#add-product',()=>{$('#product-form').reset();$('#product-dialog').showModal();});on('#briefing',async()=>{try{const r=await api('preview',{text:'Daily briefing',language:uiLanguage});answer=r.message;playBriefing=true;location.hash='voice';}catch(e){handleError(e);}});$('#kind-filter')?.addEventListener('change',e=>{$('#ledger-table').innerHTML=txTable(S.transactions.filter(t=>!e.target.value||t.kind===e.target.value));});document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>{lastCommand=b.dataset.sample;$('#command').value=lastCommand;$('#command').focus();});$('#command')?.addEventListener('input',e=>lastCommand=e.target.value);function sim(){let c=Math.round(Number($('#sim-cost').value)*100),p=Math.round(Number($('#sim-price').value)*100),q=Number($('#sim-qty').value);const valid=[c,p,q].every(Number.isSafeInteger)&&c>=0&&p>=0&&q>=0&&Number.isSafeInteger(p*q)&&Number.isSafeInteger((p-c)*q);$('#sim-revenue').textContent=valid?fmt(p*q):t("Invalid input");$('#sim-profit').textContent=valid?fmt((p-c)*q):t("Invalid input");}if($('#sim-cost')){['#sim-cost','#sim-price','#sim-qty'].forEach(id=>$(id).oninput=sim);sim();}}
function applyLanguage(){
  document.documentElement?.setAttribute('lang',uiLanguage);
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[placeholder],[aria-label]').forEach(el=>{
    for(const attr of ['placeholder','aria-label']){
      const key=attr==='placeholder'?'originalPlaceholder':'originalAriaLabel';
      const original=el.dataset[key]||el.getAttribute(attr);
      if(original&&Object.hasOwn(hindi,original)){
        el.dataset[key]=original;
        el.setAttribute(attr,t(original));
      }
    }
  });
  const toggle=$('#ui-language');
  toggle.textContent=uiLanguage==='hi'?'English':'हिंदी';
  toggle.lang=uiLanguage==='hi'?'en':'hi';
  toggle.setAttribute('aria-label',uiLanguage==='hi'?'View in English':'हिंदी में देखें');
}
applyLanguage();
$('#ui-language').onclick=()=>{
  stopCapture();
  stopSpeaking();
  uiLanguage=uiLanguage==='hi'?'en':'hi';
  language=uiLanguage==='hi'?'hi-IN':'en-IN';
  try{window.localStorage?.setItem('vm-ui-language',uiLanguage);}catch{}
  answer='';
  $('#notice').hidden=true;
  applyLanguage();
  $('#connection').textContent=t(S?'Local database connected':'Connecting…');
  render();
};
const apiDialog=$('#api-dialog');
const apiForm=$('#api-form');

function showProviderStatus(){
  $('#provider-status').textContent=['Sarvam '+t(C.sarvam?'Configured':'Missing'),
    'Groq '+t(C.groq?'Configured':'Missing')].join(' · ');
}

async function applyProviderSettings(fields,message){
  const submit=apiForm.querySelector('[type=submit]');
  const clear=$('#clear-api');
  submit.disabled=clear.disabled=true;
  $('#api-status').textContent='';
  try{
    C=await api('config',fields);
    showProviderStatus();
    $('#api-status').textContent=t(message);
    render();
  }catch(error){
    $('#api-status').textContent=t(error.message);
  }finally{
    apiForm.reset();
    submit.disabled=clear.disabled=false;
  }
}
$('#api-setup').onclick=()=>{
  stopCapture();
  stopSpeaking();
  apiForm.reset();
  $('#api-status').textContent='';
  showProviderStatus();
  apiDialog.showModal();
};
apiDialog.addEventListener('close',()=>apiForm.reset());
apiForm.onsubmit=event=>{
  event.preventDefault();
  applyProviderSettings(Object.fromEntries(new FormData(apiForm)),'Settings applied.');
};
$('#clear-api').onclick=()=>applyProviderSettings({clear:'all'},'Entered keys cleared.');

$('#manual-top').onclick=openEntry;$('#listen-draft').onclick=()=>{if(draft&&!capture)say(spokenDraft());};
$('#commit').onclick=()=>{stopCapture();save();};
$('#voice-reply').onclick=()=>record('voice-reply');
$('#correct').onclick=()=>{if(!pendingCommit)reviewDialog.close();};
reviewDialog.addEventListener('cancel',event=>{if(pendingCommit)event.preventDefault();});
reviewDialog.addEventListener('close',()=>{
  if(reviewDialog.open)return;
  stopCapture();
  if(draft)stopSpeaking();
  draft=null;
});
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>(!pendingCommit||b.closest('dialog')!==reviewDialog)&&b.closest('dialog').close());$('#entry-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);const a={kind:f.get('kind'),payment:f.get('payment'),amount:f.get('amount'),person:f.get('person')||null,product:f.get('product')||null,qty:f.get('qty')?Number(f.get('qty')):null,due:f.get('due')||null,note:f.get('note')||''};$('#entry-dialog').close();review([a],t("Manual entry"));};$('#product-form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);const b=e.target.querySelector('[type=submit]');b.disabled=true;try{await api('products',{name:f.get('name'),price:f.get('price'),reorder:Number(f.get('reorder'))});$('#product-dialog').close();await refresh();notify(t("Product created. Record a purchase to add stock."));}catch(err){handleError(err);}finally{b.disabled=false;}};window.addEventListener('hashchange',()=>{stopCapture();stopSpeaking();render();if(playBriefing){playBriefing=false;say(answer);}});
(async()=>{try{C=await api('config');await refresh();}catch(e){handleError(e);$('#connection').textContent=t("Database unavailable");}})();if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
