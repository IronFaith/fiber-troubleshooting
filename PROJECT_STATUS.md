# Project status

Updated: **2026-12-30**. This is a maintained snapshot, not an automatic health monitor.

[Live course](https://ironfaith.github.io/fiber-troubleshooting/) · [Standing instructions](AGENTS.md) · [Current behavior](README.md) · [Counter operations](counter/README.md)

## Resume in another chat

Fetch the latest repository state and read AGENTS.md and this file before continuing.

- **Current objective complete:** The owner approved publishing the visual course through Pass 3. It is live on `main`; the preview branch and PDFs remain private. No further design pass has been requested.
- **Latest verified application release:** [6593647](https://github.com/IronFaith/fiber-troubleshooting/commit/659364794cd9528d5fd5300e351e8dd916c90712) succeeded in [Pages deployment 52858076663](https://github.com/IronFaith/fiber-troubleshooting/actions/runs/52858076663). SHA-256 matched all 31 changed runtime paths and the site root. Live Chromium flows passed in English, Spanish, French and Arabic, including Home, Learn, simulations, the CAS 1 → CAS 2 dark-strand case, Normalize and reload, manual placement, practice, guided check, exams and progress. The browser checks intercepted counter requests; the Worker was not redeployed.
- **Pass 3:** Added concise reasons at the recommendation and result controls, source-specific point labels for loop and A/B VFL checks, explicit conflicts and access limits, and a copyable request for missing tools or access. A skipped cassette does not acquire a loop pass from farther down the path. The remote VFL source survives Normalize and reload.
- **Verification and delivery:** 23 focused tests passed; `npm run check` passed all 137 tests. Chromium covered the CAS 1 → CAS 2 strand B case, identity and unavailable inspection, handoff and clipboard fallback, conflict, skipped point, restricted reach, remote source, Normalize, reload, retest and separate practice. Checked English at 390/768/1440 px, Spanish and French at 390 px, and Arabic at 390/320 px. The three 16-page PDFs (96 validated captures) are in iCloud Drive → Fiber Optics Fundamentals → Design Reviews → 2026-12-30 → `Pass 3 - Troubleshooting Intelligence`. All three SHA-256 hashes matched and Windows Cloud Files reported `InSyncState=1`, `ModifiedDataSize=0`.
- **Release build:** The site root opens `home.html`, retaining the language query; explicit `index.html` opens Troubleshoot. All 23 lessons remain open. Nineteen include equipment examples with original illustrations and links to real equipment on supplier sites. Rack and routing views retain their diagrams. Runtime imports are versioned for Pages. The production build passed 23 focused checks, all 137 tests and desktop/mobile browser flows across all four languages, including 320 px Arabic.
- **Pass 2A:** 20 focused checks and all 134 tests passed. Chromium checked location selection, front/rear rack views at U30/U18, route and port lessons, rack/CAS reference, fanout and optional photos in all four languages. Eight side-by-side views per device compare against Pass 2 in the sibling iCloud folder `Pass 2A - Rack Visuals`.
- **Pass 2 verification:** `npm run check` passed all 134 tests. Chromium loaded 14 distinct images, and 12 product/article pages responded. English, Spanish, French and Arabic browser flows covered the equipment dialog, lessons, patching, checklist, manual tools, practice, guided check, exams, Normalize and reload. After direct/CAS 1 passes and a CAS 2 failure, VFL A/B passed at CAS 1 and B was dark at CAS 2. Findings isolated strand B and contacts in the added span without declaring a specific defect.
- **Review delivery:** iCloud Drive → Fiber Optics Fundamentals → Design Reviews → 2026-12-30 → Pass 2 - Equipment and Troubleshooting. Three PDFs compare 24 views apiece at 390, 768 and 1440 px (144 validated screenshots), plus a three-page guide with 17 links. File hashes matched and Windows Cloud Files reported all four in sync. Earlier review files are separate. Keep iCloud as the remote review channel.
- **Publication boundaries:** The public build links to supplier photos rather than embedding them. Reuse clearance remains unresolved; see [SYLEX](https://www.sylex.sk/privacy-policy/terms-of-use/) and [US Conec](https://www.usconec.com/legal). The current learner examples use fictional records; older public commits retain named-system references. The [public Meta Code of Conduct, pp. 17–19](https://s21.q4cdn.com/399680738/files/doc_downloads/governance_documents/2026/12/Innovating-Operating-Responsibly-The-Meta-Code-of-Conduct.pdf#page=17) raises separate confidentiality and external-writing questions. Private agreements and internal clearance are unavailable.

## Previous connection-view release
- **Completed and published:** Step 2 now shows an active device-port list beside a boxed connection path. The highlighted Device A port 5/1 has leg serial DEMO-L07; its mapped passive shows CAS 1, port 12 and MMC head SN.4827.0619. Onward boxes show fictional CAS/port/head values and a Device B endpoint. Leg and head serials are distinct fields. The optional full A/P build and connection path both respond to the three/six-passive choice. The five-step overview stays compact. Product names were removed from displayed content and translation catalogs; the old internal glossary anchor remains for compatibility. All four languages are updated.
- **Verification:** Focused behavior/locale checks passed (15 tests), then `npm run check` passed all 134 tests. Desktop browser checks confirmed the highlighted fields, keyboard jump to the mapped CAS and both three/six-passive views. Spanish, French and Arabic labels were checked on mobile, including 320px Arabic; full serials remain on one line without page overflow. The five-step overview remains intact, the rendered guide contains no named systems, and no browser errors were recorded. The published page was refreshed and its neutral heading, selected leg serial and mapped CAS/port/head serial verified.
- **Verified application release:** [49a9539](https://github.com/IronFaith/fiber-troubleshooting/commit/49a9539a814151ae706a1f43592b84ce251929a6). Its [exact Pages deployment](https://github.com/IronFaith/fiber-troubleshooting/actions/runs/41384387824) succeeded. SHA-256 comparisons confirmed all 18 changed runtime files served by Pages match the commit.
- **Previous milestone:** The generic connection-view milestone is complete and live.
- **Blockers:** None for the connection visual. The separate serial-format question remains unresolved below; new DEMO values are explicitly illustrative placeholders.

## Serial research retained

The user rejected the invented dotted serial convention. US Conec's July 2025 guide covers components and part numbers without specifying assembly serial formatting. Its collaborator SYLEX documents unique serial labels at both assembly ends, separately from ordering codes. These sources do not establish a universal prefix/suffix pattern. The earlier fictional `SN.4827.0619` remains unchanged; no replacement was selected. The actual cable-assembly manufacturer is still unidentified. Keep any eventual example invented; do not publish or search a potentially real workplace serial to resolve that question.

The preceding generic-content release [f80d36e](https://github.com/IronFaith/fiber-troubleshooting/commit/f80d36e14b8b94af23a73b7618d80b770ad979f4) was verified through [its exact Pages deployment](https://github.com/IronFaith/fiber-troubleshooting/actions/runs/41348243392) and all 46 changed runtime files. Its generic records, fictional examples and order-independent checklist remain the baseline.

## Boundaries and retained behavior

- The checklist accounts for the head and all legs in any order. It does not perform real work, delete records, enforce software sequencing or certify link health.
- Port names do not define physical positions. Fictional practice tasks supply the position map separately and keep their existing correct answers and IDs.
- No-signal status is an observation; numeric values must be interpreted using reporting range and installed-transceiver limits. Course limits are fictional.
- All 23 lessons remain open in five stages. Existing lesson URLs, glossary IDs, scores, badges and saved attempts remain compatible; legacy internal identifiers are retained where needed.
- Troubleshooting retains source/strand evidence, conflicts, test history, Normalize behavior and unverified inaccessible equipment. No live equipment or record service is connected.
- The footer includes a privacy disclosure for the existing counter. See counter/README.md for storage and counting behavior.
- This is a content revision, not legal clearance. No agreement, workplace screenshot or private source document is included. Historical repository copies and previous deployments are outside the approved cleanup scope; editing the current site does not erase them.

## Public technical basis

- [FOA: project documentation](https://www.thefoa.org/tech/ref/OSP/design.html): record cable/fiber identities, connections and test results and maintain documentation.
- [Cisco: optical troubleshooting](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9200-switch-stack/222738-troubleshoot-fiber-links-on-catalyst-900.html): interpret optical readings using the transceiver’s thresholds and test evidence.
- [US Conec: MMC connectors](https://www.usconec.com/featured-products/mmc-connector-solutions/performance): public connector characteristics. Original course drawings are schematic; actual assembly specifications govern.
- [US Conec: MMC Product Solutions Guide, July 2025](https://www.usconec.com/media/nr1n3pm1/tn-1110_mmc-psg-rev_10.pdf): connector components and their part numbers; no assembly serial format was found in the reviewed text.
- [US Conec: MMC collaborators](https://www.usconec.com/collaborators): identifies SYLEX as a supplier of assemblies using US Conec MMC connectors.
- [SYLEX: MMC-to-LC Duralino fanout](https://www.sylex.sk/product/1x16f-mmc-to-1x16f-lc-16-fiber-duralino-fanout/): unique serial labels at both ends, separately listed ordering codes. This particular product is 16-fiber; it is a reference for assembly identification, not evidence for the course's illustrative twelve-leg arrangement. Link to public documentation without copying its drawings or treating publication as a reuse license.

## Maintaining this record

Refresh this handoff, AGENTS.md and relevant README passages for accepted changes. Verify claims against the repository and commit/push the notes with the authorized work. Record deployment evidence only after checking the exact commit and served files. Historical plans are not new scope.
