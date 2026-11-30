# Pitch deck references

Source pages and pricing checked 30 November 2026. Prices are published rates and may vary by plan or change over time.

The hackathon name and theme follow the [Scaler × Wispr Flow event page](https://hackos.scaler.com/wispr/).

## Market

- NSO / Ministry of Statistics and Programme Implementation, *ASUSE 2025 Report: Operational and Economic Characteristics*, May 2026, Figures 1 and 3B. The annual survey estimates 79.2465 million unincorporated establishments in scope. “Other retail trade” (T5, NIC 47) is 26.49% of that total. Multiplying the two yields roughly 20.99 million, shown as 2.10 crore on slide 9. It is a broad retail proxy with categories beyond kirana and does not measure willingness to pay. [Full report](https://mospi.gov.in/uploads/publications_reports/publications_reports1778063953577_942565ce-f832-4fc4-aa99-90b0b2a5a6e1_ASUSE_2025_Full_Report.pdf)
- NSO / MoSPI, *Key Features of ASUSE 2025*, March 2026. The factsheet reports 39.4% of establishments using the internet across all surveyed activities. This figure provides context. The deck keeps SAM unquantified until the proposed launch wards can be screened. [Factsheet](https://www.mospi.gov.in/uploads/publications_reports/publications_reports1774347275480_658da785-11e1-4df3-9f02-27e08a8675f6_Factsheet_ASUSE_2025-f.pdf)
- NSO / MoSPI, *Quarterly Bulletin of Unincorporated Sector Enterprises, July–September 2026*, November 2026. The press note reports 9.47 crore across covered activities and identifies ASUSE 2025 as the latest annual estimate. The deck uses the annual activity mix for the retail proxy and avoids mixing annual retail shares with the quarterly total. [Quarterly bulletin press note](https://www.mospi.gov.in/uploads/latestReleases/latest_release_1795428389580_8c68d462-bbda-403e-a8bb-53c7208f9540_Press_Note_QBUSE_Q3_2026_English.pdf)

## Dependencies

- Wispr Flow pricing lists a limited Free tier and Pro at US$15/user/month. The desktop app inserts dictation into a focused text field. Vyapar Mitra accepts that input through its existing editable transcript field. [Pricing](https://wisprflow.ai/pricing) · [Dictation guide](https://docs.wisprflow.ai/articles/6409258247-flow-bubble-requirements)
- Sarvam API docs list pay-as-you-go transcription at ₹0.49 per minute and Bulbul v3 synthesis at ₹3 per 1,000 characters. [Sarvam API pricing](https://docs.sarvam.ai/api/getting-started/pricing)
- Groq lists GPT-OSS 20B at US$0.075 per 1M input tokens and US$0.30 per 1M output tokens. The app sends a structured draft request only when local patterns cannot handle a transcript and a Groq key is configured. [Groq model rates](https://console.groq.com/docs/models) · [Structured outputs](https://console.groq.com/docs/structured-outputs)

## Product and design

- App architecture and current capabilities come from the repository’s `app.py`, frontend, Docker files, README and tests. Real browser captures use the fictional sample shop and are stored in `assets/`.
- Slide 6 uses the supported “Confirm” and “पुष्टि करें” commands. The suggested “Haan, save karo” is absent from the current confirmation phrase list. Slide 7 uses “Show cash forecast” because the prototype supports a seven-day estimate, rather than a specific forecast for tomorrow.
- Pilot, pricing model and target adoption are proposals. The founder did not supply public GitHub, demo video or hosted product URLs for the deck.
- Original generated kirana illustration on slide 2. Inter and Noto Sans Devanagari are redistributed under the bundled SIL Open Font Licenses.
