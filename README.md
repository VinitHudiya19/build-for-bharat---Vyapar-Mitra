# Vyapar Mitra AI

**Scaler × Wispr Flow Build for Bharat · Livelihoods and Small Business**

Vyapar Mitra is a voice-first ledger for small Indian shops. A shopkeeper can say, “Sold three Biscuit for thirty to Ramesh on credit,” hear the proposed entry, and confirm it by voice. The app records the sale, takes three units out of stock, and adds ₹30 to Ramesh’s khata. When Ramesh pays ₹20 back, the ledger records the cash received and reduces his balance. Sales stay the same.

## The problem

At a busy kirana counter, a single sale can change three things at once: what sold, what’s left on the shelf, and what a customer owes. If one detail goes into a notebook, another into a calculator, and a third is left until closing time, it’s easy to lose track. The risk is clearest with udhaar. A sale on credit and the money collected later are separate events, and the shopkeeper needs to see both when deciding whether there is enough cash to pay a supplier.

Vyapar Mitra lets the shopkeeper record the event in one sentence while the details are still fresh. The draft is shown and read back so a wrong name, amount, or quantity can be corrected before it affects the books.

## What it does

| Feature | What you can do |
| --- | --- |
| Voice entry and review | Speak a transaction, check the draft, and confirm, cancel, or say the full corrected transaction. Edit the transcript or use **New entry** if needed. |
| Sales and stock | Record cash, UPI, or credit sales. Itemized sales reduce stock and use the recorded weighted-average purchase cost. Purchases add stock. |
| Khata and suppliers | See customer balances, record repayments, track supplier dues, and record payments against them. |
| Cash Flow Guardian | See the seven-day projection from recorded cash and UPI, scheduled collections, and supplier dues. |
| Daily briefing | Ask for sales, expenses, stock, credit, or the cash forecast. Answers come from the ledger. |
| Hindi and English | Switch the interface and supported answers from the header. The voice screen also lets you select a microphone language, including Marathi. |
| Sample shop and export | Explore a clearly marked fictional shop with 8 products, 48 entries, and seven days of sales. Export the latest 200 transactions as CSV. |

## Run with Docker

Install Docker with Compose. From the repository root, run:

```sh
docker compose up --build
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) on the same computer and select **Load sample data**. Startup, typed commands, and manual entry work without a `.env` file or API keys. Microphone recognition and spoken playback without a key depend on the browser. The first build needs internet access to fetch the base image and Python packages.

Run `docker compose ps` to check the service. The container checks the database through `/healthz`. Records live in the named `ledger` volume and survive `docker compose down`. Existing ledgers keep their records. For a fresh sample shop, use a new Compose project such as `docker compose -p vyapar-demo up --build`. Set `VYAPAR_PORT` if port 8000 is busy.

For local development without Docker, install `requirements.txt` in a Python virtual environment and run `python -m uvicorn app:app --host 127.0.0.1 --port 8000`. On Windows, `START_WINDOWS.bat` also starts the local app.

## Three-minute demo

1. **0:00–0:30** Load the sample shop and point out the upcoming supplier dues. Switch to Hindi, ask **“आज का सारांश”**, then switch to English for the transaction.
2. **0:30–1:30** Tap the microphone and say **“Sold five Biscuit for fifty to Ramesh on credit.”** The app reads back the draft and starts listening again. Say **“Sold three Biscuit for thirty to Ramesh on credit.”** Wait for the corrected readback and say **“Confirm.”**
3. **1:30–2:20** Show stock down by three and Ramesh’s balance up by ₹30. Say **“Ramesh repaid twenty cash”** and confirm. Cash rises by ₹20 and his outstanding credit drops by ₹20. Sales stay where they were after the sale.
4. **2:20–3:00** Ask **“Show cash forecast.”** Open Business insights to show the same figure and its inputs, then refresh to show the ledger is still there.

## Supported voice commands

These examples work with the local parser on the sample shop. In the voice screen, tap the microphone or enter the same sentence in **Your command** and choose **Review transcript**. Use the full amount and payment method. Purchases and itemized sales require an existing product name and whole-unit quantity.

| Say this | Expected result |
| --- | --- |
| “Sold 5 Biscuit for 50 cash” | ₹50 cash sale and five fewer units of Biscuit |
| “Sold 3 Biscuit for 30 to Ramesh on credit” | ₹30 sale posted to Ramesh’s khata after confirmation |
| “Ramesh ne 200 wapas diye cash” | ₹200 cash repayment against existing credit |
| “Bought 10 Milk for 240 cash” | Ten units added and ₹240 recorded as a cash purchase |
| “बिजली खर्च 800 रुपये नकद” | ₹800 cash expense |
| “आज कितना मुनाफा हुआ?” | Today’s recorded profit, or a message explaining missing costs |
| “आने वाले भुगतानों का हिसाब?” | Recorded funds, expected collections, dues, and the seven-day projection |
| “आज का सारांश” | Daily summary of sales, expenses, credit, low stock, and cash outlook |
| “Confirm” / “पुष्टि करें” | Save the open draft through **Respond by voice** |
| “Cancel” / “रद्द करें” | Discard the open draft through **Respond by voice** |

To correct a draft, say the full revised transaction, including the details that stay the same. The replacement comes back for a fresh confirmation. After a microphone command, the app listens for a reply once playback ends. Say **“Confirm”**, **“Haan, save karo”** or **“पुष्टि करें”** to save. If playback or recognition is unavailable, use **Respond by voice** or the review buttons.

## Wispr Flow

Wispr Flow can enter a spoken test phrase in the **Your command** field. Open the desktop app, focus that field in Vyapar Mitra, and use your configured Flow shortcut. When the text appears, choose **Review transcript** and check the draft. This uses desktop dictation. The web app’s microphone and spoken confirmation use separate speech paths. [Wispr Flow dictation guide](https://docs.wisprflow.ai/articles/6409258247-flow-bubble-requirements)

Live Wispr Flow dictation has yet to be verified for this prototype. For a submission recording, show the phrase appearing in the field and the draft it produces. Describe any development use based on the sessions actually completed.

## Architecture

```text
Microphone or editable transcript
              |
              v
  Preview API -> local rules -> Groq if configured and needed
              |
              v
      Validate and review draft
              |
       Explicit confirmation
              |
              v
  Commit API -> SQLite journal, stock and balances
              |
              v
     Updated dashboard and spoken receipt
```

FastAPI serves the interface and the business API. Preview runs the same business checks as commit and rolls back its temporary changes. Commit uses one database transaction for the confirmed batch and an idempotency key for retries. Each posting produces balanced journal lines. Amounts are validated with Python `Decimal` and stored as integer paise. Missing item costs leave profit incomplete.

The cash forecast adds recorded cash, UPI, and dated customer collections, then subtracts supplier amounts due through the next seven days. It includes overdue items and assumes collections arrive. Undated liabilities, future sales, and unrecorded expenses fall outside the estimate. UPI balances reflect entered records.

## Technology stack

| Layer | Tools |
| --- | --- |
| Interface | HTML, CSS, JavaScript, browser speech recognition and speech synthesis where supported |
| API and validation | Python, FastAPI, Uvicorn, Pydantic |
| Storage and accounting | SQLite, Decimal, balanced journal entries |
| Optional providers | Sarvam for transcription and speech playback. Groq Whisper for transcription when Sarvam is absent, and Groq for structured drafts. |
| Packaging and QA | Docker Compose, pytest, Node.js test runner |

## Environment variables

For a live demo, open **API setup** in the app header. Enter a Sarvam key, a Groq key, or both. Start with the default Groq model, `openai/gpt-oss-20b`. The panel shows which providers are configured without displaying saved keys. Keys entered in the app live in server memory until cleared or the server restarts. **Clear entered keys** restores any settings supplied through the environment. To test Groq, try a phrase outside the local patterns, such as “रमेशला दोन बिस्किटे वीस रुपयांना उधारीवर विकली” with the sample shop. A successful provider draft shows **Groq** as its source. [Groq structured outputs](https://console.groq.com/docs/structured-outputs)

For optional provider access, copy [`.env.example`](.env.example) to `.env`, fill in the values, and restart. With Compose, run `docker compose up -d` to apply changes. Keep keys server-side and out of version control.

| Variable | Default | Purpose |
| --- | --- | --- |
| `SARVAM_API_KEY` | Blank | Enables server-side transcription and speech playback. |
| `SARVAM_STT_MODEL` | `saaras:v4` | Sarvam transcription model. |
| `SARVAM_TTS_MODEL` | `bulbul:v3` | Sarvam speech synthesis model. |
| `SARVAM_TTS_SPEAKER` | `shubh` | Speaker for the configured synthesis model. |
| `GROQ_API_KEY` | Blank | Enables Groq draft extraction and Whisper transcription when Sarvam is absent. |
| `GROQ_MODEL` | `openai/gpt-oss-20b` | Optional override for a Groq model with strict structured output support. |
| `DATABASE_PATH` | `data/vyapar.sqlite3` | Native database path. Compose uses `/app/data/vyapar.sqlite3` inside the named volume. |
| `VYAPAR_PORT` | `8000` | Host port for Compose. The service binds to localhost. |

## Testing

With Python and Node.js available, run from the root:

```sh
python -m pip install -r requirements.txt
python -m pytest -q
node --check static/app.js
node --test tests/voice.test.cjs
docker compose config --quiet
```

Python tests use temporary databases and cover balanced postings, stock and khata updates, atomic rollback, duplicate requests, demo data, and Hindi commands. JavaScript tests simulate recording, permission denial, spoken correction, and a retry after a dropped save response. Provider contract tests use mocked responses. A clean Compose smoke test reached healthy status with blank credentials and retained fictional records after container recreation.

For the browser round, rehearse the script with a real microphone. Check the transcript, listen to the draft, correct an amount or quantity, confirm, and compare the ledger and stock before and after. Headless Chrome recorded two synthetic speech clips and sent both through live Groq transcription. One initial tap produced one confirmed sale, with stock and UPI balances verified after reload. A complete run with a physical microphone remains unverified.

## External dependency risks

| Dependency | What can go wrong | Recovery |
| --- | --- | --- |
| Browser speech | Permission denial, an unsupported browser, poor recognition in a noisy shop, or unavailable speech services. Recognition can depend on the browser vendor’s network service. | Edit the transcript, use desktop dictation, or enter the transaction manually. |
| Sarvam | An invalid key, quota, model change, network delay, or service outage can interrupt transcription or playback. | Select browser speech where available or use the editable transcript. Playback can fall back to browser speech synthesis. |
| Groq | An unavailable model, quota or network error can interrupt transcription or draft extraction. | Switch to browser speech, edit or type the transcript, or use manual entry. Every draft goes through validation and confirmation. |
| Wispr Flow | Dictation depends on its own setup, permissions, account, and availability. | Use the app microphone or type in the same field. |

Sarvam receives microphone clips and speech text when configured. If only Groq is configured, Groq Whisper transcribes microphone clips and the browser reads the draft aloud when playback is available. Groq can also receive the transcript and catalog names when local extraction cannot interpret a command. Use fictional data for demos and provider testing.

## Prototype limits

- Designed for one shop on one computer. Running a public instance requires authentication, role controls, and tenant isolation.
- Local parsing covers specific Hindi, Hinglish, and English patterns. Marathi input is selectable and can use configured providers. Live coverage across languages and accents remains unverified.
- Stock uses whole units, and contacts are matched by name. The UI and CSV export show the latest 200 transactions.
- The ledger records sales and payments. Bank reconciliation, payment processing, GST invoices, reversals, offline sync, and a backup/restore workflow are outside the current prototype.

## Roadmap

1. **Rehearse the voice flow on shop-floor audio.** Check Hindi, Hinglish, Marathi, and English with real microphones. Track which names, products, and amounts need correction.
2. **Make errors recoverable.** Add auditable reversals, tested backup and restore, and a paginated export.
3. **Support shops with staff.** Add sign-in, shop-level access boundaries, and cashier and owner roles before shared hosting. Evaluate PostgreSQL when concurrent use warrants it.
4. **Pilot with consent.** Test with a small group of shops, review accounting and tax requirements, and use the results to decide which invoice, billing, and reconciliation features to build.
