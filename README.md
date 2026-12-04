# Aashish Rai Portfolio Website

A beginner-friendly Product Design portfolio built with semantic HTML, shared CSS, and vanilla JavaScript. The visual direction follows the Framer reference without copying its implementation architecture.

## Page Architecture

```text
index.html
|-- about.html
|-- washbar.html
|-- progressive-labs.html
`-- ethical-ux.html

All five pages -> style.css + script.js + local assets
```

Each content page owns its HTML, title, description, and future sections. There is no query-param router, shared project content object, or JavaScript text injection. Case studies can have genuinely different section counts.

Progressive Labs is an evidence-led professional case study with collaborative attribution, real before/after and design-foundation artefacts, responsive designs, and confirmed delivery through developer handoff. Public launch and measured business impact are not claimed. Ethical UX connects attributed literature and exploratory survey themes to a low-fidelity cancellation exercise, peer critique, limitations, and planned tests. Survey statistics are omitted until its sample conflict is reconciled. Washbar is a client-reviewed design-and-build case study with confirmed end-to-end ownership, dated iterations and a live staging build; production launch and impact are not claimed. About is a seven-section professional profile using confirmed role dates and the Master of Digital Media completion in June 2026. Generic template copy was removed rather than republished as research or results.

## Folder Structure

```text
Portfolio/
|-- AGENTS.md
|-- README.md
|-- docs/
|   |-- PORTFOLIO-STRATEGY.md
|   |-- CASE-STUDY-FRAMEWORK.md
|   |-- CASE-STUDY-AUTHORING.md
|   |-- DESIGN-SYSTEM.md
|   |-- CONTENT-SOURCE.md
|   |-- DECISIONS.md
|   `-- ROADMAP.md
|-- projects/
|   |-- washbar.md
|   |-- progressive-labs.md
|   `-- ethical-ux.md
|-- assets/
|   |-- Aashish-Rai-Resume.pdf
|   |-- fonts/
|   `-- images/
|-- index.html
|-- about.html
|-- washbar.html
|-- progressive-labs.html
|-- ethical-ux.html
|-- style.css
|-- script.js
`-- design-qa.md
```

## Shared Behaviour

| Link | Destination |
| --- | --- |
| Logo | `index.html#hero` |
| Work | `index.html#work` |
| About | `about.html`, with a current-page state on About |
| Resume | Local PDF preview in a new tab |
| Contact | `index.html#contact` |

Homepage cards link to Wash Bar, Progressive Labs, and Ethical UX in that order. UEM / MDM is not currently public; its knowledge and assets are not deleted.

Footers contain internal navigation and only confirmed email, LinkedIn, and Resume destinations. Simran Pakhrin's confirmed Behance credit is specific to Progressive Labs, not a generic footer social link.

`script.js` handles the mobile menu, Escape/focus return, closure on navigation or desktop resize, measured header/section-nav offsets, and the dark-page scroll state used by Home and About. One reusable IntersectionObserver tracks real case-study sections; it does not route or inject content. Navigation stays visible on mobile without JavaScript. All page content and links are static HTML.

Observer setup ignores a detached bar, a zero-height viewport or non-finite computed
measurements rather than passing an invalid margin to the browser. Normal measured offsets and the existing
ResizeObserver/resize recovery remain unchanged; no new navigation feature is added.

CSS retains hover, press, focus, and menu feedback. Hero and contact actions remain stationary. Reduced-motion preferences remove animation and smooth scrolling. Route-dependent content entrances were removed; adjust `--motion-fast` and `--motion-ui` for the remaining feedback.

## Local Assets

- `assets/fonts/`: local Inter and its SIL Open Font License.
- `assets/images/homepage-texture.jpg`: existing static reference texture.
- `assets/images/`: existing project covers.
- `assets/images/progressive-labs/`: eleven original artefact images extracted from the supplied project documentation; the source/figure index is in `projects/progressive-labs.md`.
- `assets/images/ethical-ux/`: two privacy-reviewed original handwritten exercise images; no raw survey records, response screenshots, or participant identifiers. Their source-object index is in `projects/ethical-ux.md`.
- `assets/images/washbar/`: eleven visually reviewed browser captures of the original site, actual archived iterations and current staging. Source/claim limits are in `projects/washbar.md`; dimensions and the publication report are in `docs/WASHBAR-CASE-STUDY-REPORT.md`. Private client correspondence is not copied.
- `assets/Aashish-Rai-Resume.pdf`: preview target, not a forced download. Browser PDF preferences may affect how it opens.

No new Open Graph images are supplied.

## Run Locally

Open [index.html](index.html) directly in a browser. No build step or dependency installation is required.

For a local HTTP preview, use VS Code Live Server or:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/index.html`. All other pages open at their own filenames.

Old `index.html?project=...` URLs now show the homepage rather than selecting a case study. Replace shared links with the standalone URLs. Deployment-time redirects are future work.

## Maintain the Pages

1. Read the source-of-truth documentation, relevant project evidence and [case-study authoring guide](docs/CASE-STUDY-AUTHORING.md).
2. Record each material claim's source and VERIFIED / OBSERVED / ASSUMPTION / UNKNOWN / WIP state in `projects/*.md` before or alongside its HTML. Reuse existing case-study classes where useful.
3. Do not reproduce every generic section or invent a result to fill an empty slot.
4. Update the shared header/footer in all five files when their destinations or structure change.
5. Test mobile, tablet, desktop, keyboard navigation, reduced motion, and enlarged text.

Completed case studies use `editorial-study` for reusable typography, chapter links, decision rows, image inspection, and spacing. Project-specific classes add only the patterns needed for that story; the shared system does not dictate chapter count. Ethical UX uses semantic HTML evidence chains and an ordered cancellation flow, not a simulated product or fabricated survey charts.

All three project pages use `.case-section-nav` with a `.case-container.case-section-nav-inner` row. Its width remains the existing 1280px maximum. The row sticks below the primary header and scrolls horizontally when labels do not fit; links remain readable and keyboard accessible. Progressive Labs has nine chapters, Washbar ten, and Ethical UX twelve research-led chapters, from Snapshot to Reflection. The active chapter uses the existing action blue plus an underline, not colour alone. Each project reuses the existing observer, anchors, focus and reduced-motion behaviour; its layout additions remain project-specific.

The 2026-10-08 Ethical UX pass distinguishes closed-question evidence, synthesised
open-ended concerns, four design principles, the original five-screen exercise,
retrospective product decisions, peer critique and proposed validation. The submitted
response source was checked privately against aggregate screenshots; participant
eligibility remains unresolved. No survey percentages, demographic claims, respondent
records, raw sheet links or fabricated quotations are published. Details and the
remaining publication gate are in `docs/ETHICAL-UX-CASE-STUDY-REPORT.md`.

Shared `.navbar`, `.logo` and `.nav-links` rules now use Home's geometry in both themes. The light header's inset divider does not add height. Header/nav sizes are measured with ResizeObserver, including enlarged text. Root scroll-padding counts both bars once; avoid adding a second combined offset to sections. Reduced motion removes indicator transitions and animated row scrolling. Image figures share `.case-figure`, descriptive alt text, real dimensions, natural proportions and meaningful captions. The authoring guide maps full-width, comparison, before/after, annotated, responsive and research evidence patterns to existing classes.

About uses the scoped `about-profile` body and `about-page` main. Its dark introduction/story, light principles/experience/capabilities/interests, and dark Connect preserve the same Inter, blue accent, navigation and footer. Font-relative layouts stack when enlarged text needs more room. An approved portrait can be added inside `about-identity` later; none is currently displayed. Capabilities are bounded practice, not percentage ratings or expertise promises. The About publication record is in `docs/CONTENT-SOURCE.md`.

Shared markup is deliberately repeated to keep this project readable and usable without JavaScript or a build system. A template/build step can be considered later if maintenance becomes difficult.

## Known Content Limits

The homepage's "2+ Years of Corporate Exp." claim remains disputed and unchanged. Washbar ownership and client context were explicitly confirmed on 2026-10-08; detailed research protocols, rejected-option records and business outcomes are not established. Its staging enquiry form has no delivery endpoint. Review first-person reflections before deployment, validate customer tasks, connect/test enquiry delivery and confirm production launch separately. Ethical UX sample eligibility remains unresolved.

Historical project notes may describe the retired template; they remain evidence/history, not current published narratives. D-014 in `docs/DECISIONS.md` records the architecture resolution. See `design-qa.md` for tests and limits.
