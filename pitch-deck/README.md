# Vyapar Mitra AI pitch deck

The submission PDF is in this directory. The editable deck is [source/deck.html](source/deck.html) with [source/deck.css](source/deck.css). Open the HTML in a browser to preview the slides. The deck assets are local, including the fonts and their licenses.

## Reproducing the PDF

Use Node.js, Playwright, an installed Chrome, and Python with PyMuPDF. Set `VYAPAR_PLAYWRIGHT` to an absolute Playwright module path if it is not installed in your usual Node.js module path.

```sh
node pitch-deck/source/render.cjs
python pitch-deck/source/verify.py path/to/qa-output
```

The verifier uses PyMuPDF and Pillow. It renders one PNG per slide, checks the slide count, page aspect ratio, extractable text, links and embedded Devanagari font, and creates review sheets.

## Product evidence

`capture.cjs` captures genuine Chrome screenshots from an isolated local instance of the prototype. It creates and verifies a fictional ledger, enters the example transcript, reviews it, confirms with the on-screen button, and records the before and after values in [assets/demo-evidence.json](assets/demo-evidence.json). To recapture, run it from the repository root with Python application dependencies installed and localhost port 8022 available.

```sh
node pitch-deck/source/capture.cjs
```

The screenshot flow uses a typed transcript and on-screen confirmation. Simulated browser recognition tests exercise voice correction and confirmation separately. No real customer records or provider credentials are needed. The shop scene on slide 2 is an illustration. See [references.md](references.md) for source notes.
