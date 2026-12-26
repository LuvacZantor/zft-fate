# ZFT Fate | Shared Dice replacement audit and development proposal

**Date:** 2026-12-25 (Eastern)  
**Status:** Revised 2026-12-25 following owner approval to start local V14 development. Initial audit evidence below remains historical; no live tests, deployment, or GitHub writes.  
**Target:** FoundryMini, Foundry 14.371, D&D5e 6.1.2, Node 24.24.0 (last recorded; recheck installed versions).  
**Owner decision:** ZFT Fate should own Fate resources and reward distribution; do not depend on Shared Dice at runtime. Preserve V13 unchanged.

## Owner-approved scope revision (2026-12-25)

- Fresh V14-native resource definitions, not a V13 world or user migration. All accounts start with zero Fate resources; do not import legacy balances or account mappings.
- Seed editable defaults once: Fate Coins, maximum 10, gifting enabled; Fate Dice, maximum 2, gifting disabled. Both enabled; default priority 0; players/trusted/assistants edit none, full GM edit all. Retain standard spend/gift actions and four chat templates. Use new stable native IDs, independent from production resource IDs.
- Default image paths: `modules/zantors-image-assets/images/icons/shared_dice/fatecoin_icon.webp` and `modules/zantors-image-assets/images/icons/shared_dice/fate_die.webp`. Reference existing assets only, no copying or embedding art. GM can choose or type alternate image paths, settings persist without reseeding. Missing image loads native fallback; exact asset package availability on V14 remains unverified.
- Owner supplied Shared Dice 2.3.0 read-only console export from d-d-dev-world; both configured resource definitions, permissions, messages and paths confirmed. Do not include actual user IDs or balances in module or repository. Export did not identify core version, global grouping delay or client settings; use upstream defaults for new world.
- Local dev.1 authorized: resource foundation first, GM-controlled world setting, HUD, manager, configurable types; no migration implementation. If trusted automatic player request transport is not verified, explicit GM review is the initial safe test workflow; this is a temporary deviation from immediate Shared Dice spending/gifting, not production parity. Reward profiles and statistics are deferred to subsequent builds; no draft rules enabled.
- Historical audit details about preserving imported legacy data below are retained solely as reference where explicitly marked, not active requirements. No GitHub write, release or live deployment authorized. This owner-directed local effort does not alter the canonical migration queue.

## 1. Executive decision

Adopt a V14-first native ZFT Fate economy using Shared Dice 2.3.0 as the MIT-licensed reference and selectively reuse its tested design/schema/presentation logic. Build a distinct ZFT-styled HUD that retains lower-left player list placement, user-configured icons, familiar actions, accessibility, and all functional contracts. Do not simply rename the upstream module or copy its transaction layer without review. Introduce one authoritative economy, not two synchronized ledgers. Build and test resource parity first, then GM award profiles and optional statistics bonuses. No importer is required in the approved scope; start from new native definitions and zero balances.

Shared Dice 2.3.0 is itself a published V14-capable candidate, so replacement is an architectural simplification/control decision, not an emergency compatibility workaround. It remains the known production fallback subject to checking the actual installed package and configurations. Retain its original source and license and keep the V13 world untouched. Neither ZFT Dice (visual dice models) nor ZFT Tools owns balances.

## 2. Verified baseline and provenance

| Source | Observed result |
|---|---|
| Uploaded shareddice.zip | 33,510 bytes; 18 files, 7 directory entries; 107,286 uncompressed bytes; CRC clean; SHA-256 689e55fe68fce881c0f5a262db1ada0134c5c0a4f532f16ed11f1fe3d978d103 |
| Upstream [release 2.3.0](https://github.com/Belodri/shareddice/releases/tag/2.3.0) | Published July 24 2026; latest release returned by connected GitHub; author reports V14 verification; manifest min 13, verified 14.364, max 14. Not independent testing on 14.371. |
| Upstream [tag tree](https://github.com/Belodri/shareddice/tree/2.3.0) | Tree response SHA 15cc5b4d5916d59cb3bbfcd761995070a57f2f4d; 17 of 18 uploaded files match tagged Git blobs. Manifest differs from source template but exactly matches published release manifest SHA-256 910cd274115af241c677df5b04afa7a93182046145d1dee7995403daa32a1041. |
| Upstream release ZIP | Published asset 33,705 bytes, SHA-256 426e42c45dbc0e27e8fae2330439bf59edc61a034eb80fb94a3a646edebe1b9a; supplied archive is not byte-identical (different wrapper/archive). File-level verified parity as above. |
| ZFT Fate [develop-v14](https://github.com/LuvacZantor/zft-fate/tree/develop-v14) | HEAD 9d787a8b2b3e18c9c792e4475516641c71e5c35e (same as develop); tree contains LICENSE, README.md, docs/PLAN.md only; no runtime, tests, manifest, release build or separate handoff/status page. Last plan commit docs: establish ZFT Fate development plan. |
| ZFT Fate [main](https://github.com/LuvacZantor/zft-fate/tree/main) | HEAD 19dcd9a0ad77dce2d4705895cadab37c776dc7f2; LICENSE and generic README. No production Fate runtime. |
| ZRI migration [STATUS](https://github.com/LuvacZantor/zri-infrastructure/blob/main/projects/foundry-v14-migration/STATUS.md) | 23 repos; 15 active, 13 committed candidates, Marching Order then Overland Travel active; Fate planning/future. Shared Dice is third-party, absent from current compatibility matrix. |
| Actual installed Shared Dice configuration | Read-only console export confirms 2.3.0, both resource definitions and icon references. Foundry core and actual V14 asset availability, world grouping and client preferences remain unknown. Legacy balances deliberately excluded from implementation. |

The source plan was initially V13-first and required Shared Dice. Its native-replacement scope and target must be revised; original plan remains reachable at the pinned commit. No approved rules/probability values are inferred from draft examples. Current ZFT standards and migration status control over historical plan. Sources read: central PROJECT-INSTRUCTIONS, README, DEVELOPMENT, REPOSITORY-ORGANIZATION, MODULE-AUDIT-AND-BUILD, VERSIONING, ARCHITECTURE, FILE-NAMING, VALIDATION, UI-STANDARDS; ZRI STATUS, MIGRATION-PLAN, COMPATIBILITY-MATRIX, ZFT-MODULE-INVENTORY, TEST-PLAN, ZFT-CONVERSION-ORDER, ZFT-LIVE-TEST-CHECKLIST. All from main via connected GitHub; no object-creation work in scope.

## 3. License and provenance obligations

Both repositories have MIT license texts. Shared Dice's exact upstream notice is "Copyright (c) 2025 Repository Owner"; ZFT Fate's notice is "Copyright (c) 2026 Luvac Zantor". MIT permits modification and redistribution, including combining code; retain the full upstream license/copyright text in source and every substantial-copy distribution, as well as the ZFT license. Credit Belodri explicitly in README, manifest acknowledgements and third-party notices with URL, tag and hash. Do not replace the upstream notice with a guessed name. Preserve unmodified supplied source as a protected reference in an approved source-only path or immutable artifact with file hashes. Any new reused/modified files should record their provenance. Do not copy release signing secrets or upstream auto-publishing workflow. The user-provided custom icon artwork is separate from the software license: confirm ownership/permission and asset source before distributing; do not redistribute Foundry core, premium assets or externally referenced images as if MIT. For private world assets retain references or import only specifically approved files.

Sources: [Shared Dice LICENSE at 2.3.0](https://github.com/Belodri/shareddice/blob/2.3.0/LICENSE), [ZFT Fate LICENSE](https://github.com/LuvacZantor/zft-fate/blob/develop-v14/LICENSE).

## 4. Existing runtime behavior and preservation requirements

| Area | Source/behavior | Fate replacement requirement |
|---|---|---|
| Startup | module.mjs: init settings; ready API and query registration; renderPlayers hook | Single registration, supported V14 lifecycle, no double HUD or writes |
| HUD | UIHandler appends to native user rows in #players; icons and overlay counts, including zero; enabled types sorted descending priority; overflow anchored to players-active | Same functional placement/row identities, custom icon+count, visually distinct scoped ZFT styling; no reliance on another module's UI, no duplicate rows. Test role/offline list behavior and player-list collapse. |
| Use/gift | Click own icon spends; click another gifts if enabled, sufficient funds and recipient capacity | Preserve default fast actions and optional quantity dialog; add keyboard/context-accessible actions; no mechanical roll/reroll implied by spending alone |
| Management | Ctrl/Cmd click adds; Ctrl/Cmd right-click removes if role allows. Quantity dialog optional. | Preserve muscle memory and role semantics, explicit bulk/reset preview and confirmation, separate GM manager for offline users |
| Type system | DiceType DataModel: stable id, enabled, name, img, maxPerUser (0 unlimited), sortPriority, allowGift, editPermissions per role (0 none/1 self/2 all), messages add/remove/use/gift | Retain field semantics; new native IDs, configurable Fate Coin and Fate Die mappings and optional additional types, no hardcoded current settings. Disabling retains balances. Archive before deletion or cap reduction. |
| Messages | MessageHandler configurable per action; blank suppresses; placeholders [$sourceUser], [$targetUser], [$dieName], [$amount]; group same action/resource/target on delay, custom messageData bypasses grouping | Preserve templates, grouping, blank suppression, safe escaping, actual actor identity, successful transaction counts. Chat is presentation not ledger. |
| Client settings | overflowThreshold 0–10 default 3; enableActionDialogs false; logLevel none/warn/log/info/debug | Preserve scope and upstream defaults without importing existing client data; expansion state is transient, not stored. |
| World settings | diceTypes default {}; msgGroupDelaySec 0.25–5 step 0.25 default .5 | Use fresh upstream defaults, version schema; new settings are separate and explicit. |
| Balance flags | flags.shareddice.diceData keyed by stable resource ID on Foundry User, no token/actor dependency | Same user-ID identity semantics; zero starting balances, native store with old flags untouched; offline accounts supported. |
| API | add, remove, use, gift, getUserDice, findDiceTypesByName, DiceType; window.shareddice and module.api; cancellable preAdd/preRemove/preUse/preGift and corresponding post hooks; preCreateChatMessage/createChatMessage | Provide documented namespaced zft-fate API equivalents, exact quantity/read/commit semantics; map old integration call sites explicitly, provide adapter only if required; no impersonating active upstream namespace. Preserve hook semantics for trusted callers, do not let hooks bypass authorization. |
| Localization | English, Chinese files; UI messages and placeholders | Preserve available translations, flag new untranslated text for review, no global CSS interference. |

A blank settings object is not evidence of zero balances. Confirm installed module and export before interpreting. No history ledger exists in Shared Dice; existing ChatMessages may contain history but are not a complete or reconstructible transaction source. Do not manufacture historical awards.

## 5. Source risk audit (static findings, not exploited or live reproduced)

| Priority | Evidence | Required design response |
|---|---|---|
| Critical | QueryManager._modifyQuant takes diceId, delta, userId and checks only bounds; caller-side API checks are not rechecked at privileged receiver; no trusted sender parameter in handler | Do not expose raw delta mutation. Verify trusted caller identity in actual target query transport, recheck actor, role, target, enabled, action/authorization and quantity at trusted executor. Fail closed if sender authentication cannot be established. |
| Critical | User-owned flags are mutable by permitted clients; callers may bypass UI or APIs | Choose GM-controlled persistent economy record; verify native document permissions incl. assistants and Configure Settings roles, not just module UI. Preserve role privileges at application boundary, not unrestricted storage write. Do not promise protection against trusted GMs or maliciously modified privileged clients. |
| High | QueryManager read-modify-write not serialized; gift debits then credits, compensates on failure; timeout may hide committed effect; compensation may fail | Single active authority, serial operations and durable transaction IDs, expected revision, atomic ledger commit for both sides, consistent recovery. Never blindly replay timed-out requests. |
| High | API amount validation absent; negative, fractional, NaN/infinite or unsafe integer input not explicitly rejected; disabled types only filtered in HUD | Validate strict positive safe integers for use/gift/add/remove; enforce enabled, balance, cap, allowed roles and self-gift policy; no direct API bypass. |
| High | Settings save calls cleanAllUserFlagsData; undefined resource IDs removed and over-cap balances clamped | Read-only diff; archive orphan IDs and old balances, no silent clamp/delete, explicit approved resolution of cap conflicts. |
| High | Message creation awaited after mutation; failures can be interpreted as failed economy action; debounced messages lost on client exit | Return committed transaction independently of chat status. Durable outbox/receipt state, reconcile/retry only notification, unique IDs prevent duplicate grants. |
| Medium | QueryManager computes executingUser but remote path queries targetUser; offline routing may fail; no-active-owner result | Verify V14 native query/GM routing; select active authority explicitly, offline recipient supported with active GM. Fail closed without authority. |
| Medium | Config delete confirmation constructs HTML from resource name; MessageHandler substitutes raw values and merges messageData | Use safe DOM/text escaping and constrained message data; validate asset schemes/path references; no arbitrary privileged ChatMessage creation from player request. |
| Medium | UI render appends containers and relies on players-active DOM, pointer events and ResizeObserver; no explicit updateUser hook in module | Verify stock V14 render contract, guard missing DOM, clean observer/hooks, idempotent render, subscribe to own ledger changes. Test theme/zoom and overlapping HUD. |
| Medium | Settings form rerenders on input change; UI event callbacks start promises without awaiting; potential focus/async issues | Preserve selection/focus, await/catch operations, pending feedback; test rapid input, stale state and keyboard-only paths. |
| Low | README refers to media screenshot absent in deployed ZIP; no automated tests in upstream tag | Source-only reference screenshot (not runtime); optional local developer tooling excluded from install; build own regression suite. |

Do not publish these hypotheses as confirmed upstream security vulnerabilities. Native Foundry User.query/CONFIG.queries is documented but the documented parameter shape alone does not establish authenticated caller identity. Evaluate actual 14.371 behavior before implementing; if no supported trusted sender mechanism is available, use explicit GM approval of player requests (no untrusted automatic mutation) until an approved authority transport is qualified. Existing ZFT role-based edits must remain available when securely implemented; no new dependency by default.

## 6. Proposed architecture and persistence contract

- Stable package ID zft-fate; no need to rename module directories or flags in-place. V14-only manifest min/max 14, verified omitted until actual test. Generic resource pool can remain system-agnostic; D&D-specific optional Critical Fumbles adapter tested on 6.1.2.
- Pure modules: type schema/rules, role policy, deterministic transition validation, profile outcome calculation, bonus delta calculation, migration parser, ledger invariants. Foundry adapter owns settings/documents/hooks, authority and UI.
- Proposed single GM-controlled versioned economy state (e.g. restricted world document or setting, selected after actual permission tests) with resource definitions, per-user balances, revision, transaction receipts and schema version. Prefer one atomic Foundry document update for paired gift and its receipt; verify maximum record size and retention before choosing physical layout. Do not use independently writable player flags as authoritative. If a world setting is not restricted enough for actual roles, select a permission-appropriate document or block release. Read-only display projection only, no second balance authority. History has a defined retention/export policy; never silently prune unsettled receipts; GM-private details not stored in player-readable data.
- Transaction request includes unique operation ID, semantic action, target/resource IDs, positive amount, expected revision; authenticated actor supplied by trusted transport not request body. Authority validates current state and serializes. One update commits balances and receipt, or rejects with no changes. Persist bounded deduplication records with durable recovery strategy; a duplicate ID with changed payload is an error. Retry asks status first. Multi-GM authority handoff uses version/lease and no changes during unresolved authority conflict; establish real guarantees in tests, not just client locks.
- Receipts: id, source/target, resource, requested/applied, before/after, reason/status, actor, time, revision, related distribution id; chat state separately; manual correction is another transaction, not editing history. No unavailable client or missing optional integration may silently mint resources.
- Views: lower-left compact resources beside user names; own use, gift, GM/authorized edit; overflow, quantity dialogs, informative disabled/pending indicators, icon alt/tooltip and focus. Distinct ZFT admin ApplicationV2 dark-plum/emerald, scoped CSS. Tabs: Balances, Resource Types, Distribution, History, Migration. Standalone GM settings menu; optional Tools entry.
- Integration: verified current committed Tools dev.4 scripts/main.js exposes registerTool(moduleId, tool) and collectTools, onChange mandatory; gmOnly default, use one mechanism, independent permission checks. Critical Fumbles dev.3 scripts/main.mjs exposes game.zftCriticalFumbles.getUserStats(userOrId) and reset/set methods; read only getUserStats; no resets or modifications, qualified outcomes only. Reverify actual installed versions at implementation (Tools may have newer local build). ZFT Dice and Polyhedron supply visuals only, no runtime requirement. No mandatory Session Manager (deferred), MIDI-QOL, CPR or DAE. Do not claim automatic dice-roll manipulation.
- Audit external consumers: search enabled V14 module sources and current V13 read-only macros/settings for shareddice API, hooks, namespaced IDs, asset paths and world macro/Item/Journal/Tile references. Connector source search alone cannot prove world contents; no access to actual Foundry state today. Plan to update approved V14 consumers explicitly; never shadow old namespace or activate two mutation systems.

## 7. Planned reward engine

Preserve the existing plan's GM-triggered preview and confirmation, weighted outcome profiles, selection of player users including offline accounts without actor/token, optional qualified critical/fumble statistics, manual adjustments and consolidated audit. Exclude GMs by default but permit explicit eligible selection. Configuration includes stable profile ID/version, description, enabled, weighted outcomes, mapped resource IDs, per-user/distribution caps, bonus policies. Validate non-negative safe integer grants and finite normalized weights; empty or all-zero weight table invalid. Independent randomness per selected player; preview stores results with distribution ID/profile snapshot and current revisions, writes no balances. Apply same preview (no silent reroll); revalidate selection, role, profile/resource revisions, caps and state. If changed, require review/repreview preserving audit. Apply atomically if feasible, else durable per-recipient records and explicit partial result. Show actual applied delta, cap policy and skipped recipients; no silent truncation. Default reject over-cap operation, with GM-reviewed projected capped grants supported as deliberate policy. Disabled resource excluded from awards/spending, retained in storage.

Draft existing d6 profiles retained for owner discussion (not activated defaults):

| Roll | Fate's Whim | Merciful Fate | Harsh Fate |
|---|---|---|---|
| 1 | None | None | None |
| 2 | None | +1 Coin | None |
| 3–4 | +1 Coin | +1 Coin | None |
| 5 | +1 Die | +1 Die | +1 Coin |
| 6 | +1 Coin +1 Die | +1 Coin +1 Die | +1 Die |

Bonuses disabled initially: proposed 2+ qualified fumbles => +1 Coin, 2+ qualified critical attacks => +1 Die; not approved mechanics. Counter snapshots by user, checkpoint only after committed distribution for that user; missing or decreased counter => unknown interval, GM review required. A reset followed by enough new rolls to exceed previous value cannot be reliably detected using counts alone; no claim of complete interval certainty. Optional future reset epoch/event API requires separate approval. Confirm rules, whether Fate Dice still active, caps, gifting, eligibility, checkpoint cadence and public/GM-private summaries before reward engine release. No automatic awards on crit/fumble hooks.

## 8. Historical migration alternatives (superseded; not in implementation scope)

Current ZRI policy forbids copying V13 data into V14. The owner has confirmed no balance transfer is needed. Therefore build and test only native V14 state, zero starting balances and new configurable resource defaults. The following former import/rollback alternatives are archival design notes only. A transfer of even the small V13 resource export or icon assets into V14 is a **separate owner-approved exception** to this policy; no transfer or live write authorized today. Reading/exporting V13 for requirements comparison is not importing it. Keep V13 operating as-is; do not copy world folders, LevelDB, users or actors.

A. **Existing V14 Shared Dice world:** export same-world settings, flags, actual image references and optional client preferences read-only. In migration mode block Fate writes and render no second interactive HUD. Capture backup and source fingerprint; disable legacy mutation before commit; use export so no need to register inactive legacy namespace. Validate version/schema, type IDs (keys match internal IDs), permissions, caps, safe integers, orphan resource IDs, disabled type balances, client values and missing icon references. Dry-run list user/type before/after, errors, unassigned accounts, missing icon files; no writes. Explicit GM apply against unchanged revision/export fingerprint; import by original same-world user ID, preserve exact resource IDs and definitions, never add quantities to existing destination accidentally. Seal receipt with source hash, previous snapshot and revision; retries are idempotent, reject changed export or nonempty destination unless approved reconciliation. Re-read and compare every mapped quantity, config and counts; enable Fate only after verification, keep upstream settings/flags and package intact.

B. **New V14 world from V13 configuration:** if owner explicitly authorizes scoped transfer, export only approved resource schema/config/balances and separately approved assets (not full world, no credentials/session tokens). Recreate/map accounts by owner-reviewed mapping; no name-only automatic matching, preserve resource IDs; reconcile unmatched/duplicate IDs and destination balances. Import definitions separately from balances so new campaigns can intentionally start empty. Hard-stop on wrong world, missing assets, duplicates, mismatched quantities, unsafe paths or unapproved mapping. Never copy V13 client storage wholesale; client prefs imported per client using opt-in values or set manually. No automatic balance migration between separate worlds.

Source-field mapping:
- shareddice.diceTypes => native versioned type records (enabled, img, name, capped/unlimited, sort, role policy, templates, gift).
- flags.shareddice.diceData => ledger quantity by user/resource; retain unknown/orphan values for review; zero missing only after validated known type/user.
- shareddice.msgGroupDelaySec => world message setting.
- shareddice.overflowThreshold / enableActionDialogs / logLevel => same client-scoped preferences when accessible; runtime overflow expanded set not migrated.
- img => stored path not image bytes; inventory exact path, location/source/licensing, check access from each role, fallback placeholder while unresolved. Paths may reference Foundry core, world/data assets, module assets or external URI; no assumptions. Custom art not included in uploaded archive.
- Existing legacy ChatMessages remain unchanged; initial ledger records opening balances only.

Suggested evidence collection before development: use prior read-only GM console export of version/world/diceTypes/per-user diceData; also collect msgGroupDelaySec and each client's three preferences, actual file paths and screenshots; avoid sharing full user documents, keys and personal info. Export via GM-only tool; sanitize user IDs for report/test fixtures; private operational export not Git. Source data currently unavailable.

Rollback on V14: retain exact Shared Dice package and backup plus pre-import destination snapshot. Before gameplay, disable Fate and restore destination if needed then re-enable Shared Dice; unchanged legacy values remain authoritative. After gameplay, legacy values stale: freeze actions, reconcile and preview exact reverse balance mapping including new/deleted types and actual transactions; separately approve restore/reconciliation, do not simply turn old module back on losing earned/spent amounts. Test isolated V14 backup restore (REC-01); no V13 runtime/flags touched. Never run both interactive economies simultaneously, and never synchronize continuously.

## 9. Revised work plan and deliverables (local dev.1 authorized)

| Stage | Deliverable | Exit gate |
|---|---|---|
| 0 | Read-only baseline + supplied resource definition export; check V14 installed assets, native authority contracts and integrations | Scope and defaults confirmed; asset/caller contracts still require live checks |
| 1 | Native resource parity, ledger/authorization, compact HUD, settings, offline user manager, API and tests; first complete local zft-fate-v14.0.0-dev.1.zip | All static/unit tests, role/transaction tests, no dual writer; V14-only synthetic smoke |
| 2 | Validate native zero-start, editable artwork, persistence and secure immediate player actions; next sequential dev.N | Native persistence, authorization and restart/rollback cases; no import |
| 3 | Reward profiles, preview/apply exactly once, history, optional stats and Tools; subsequent dev.N | All integration/cap/reset/partial failure tests and confirmed rules |
| 4 | Representative multi-client session incl. fresh-world replacement, all runtime cases, performance & recovery | Owner accepts exact artifact; no unresolved critical failure |
| 5 | Separately approved development commit, stable promotion on main, tag, release and deployment | Successful verification at each independent gate, not implicit from acceptance |

First build proposed: 14.0.0-dev.1 on develop-v14, not a version of existing code. Use source layout module.json, scripts/{core,adapters,ui}, styles, templates, lang, tests, tools, docs, protected reference and third-party notice. Keep source-only reference immutable and excluded from runtime per approved package rules; retain license in distribution. Build deterministic exact-checkpoint archive, single zft-fate/ wrapper for manual ZIP, complete runtime imports, assets, lang, templates and license; fail on missing files, validate CSS/JSON/JS/HTML/imports, version consistency and extracted tests. Channel-specific release ZIP root independently verified. Machine-readable build report includes dependency/version, source/ZIP SHA, file list, tests, exclusion/rollback. No upstream auto-release workflow reuse.

## 10. Acceptance matrix (live NOT TESTED; revised scope)

Use isolated FoundryMini V14 14.371 / D&D5e 6.1.2 / Node 24.24.0 last-recorded. Check installed build and dependencies. One GM, two player accounts, assistant/trusted account, second GM, offline recipient; inspect server-supported permissions. Record date/world/client role, exact version/hash, action, expected/actual, logs and PASS/FAIL; failures block affected scope. Expected diagnostics [ZFT] Fate action, transaction ID/revision, explicit denial/error, no whole user objects or secrets.

| ID | Action | Expected | Priority |
|---|---|---|---|
| FATE-01 | Enable in clean V14 lab, without optional modules; reload/restart | One HUD; no duplicate hooks, no initialization writes to legacy namespace | Critical |
| FATE-02 | Configure enabled/disabled types, icon, zero/unlimited/max, priority, permissions, four templates; cancel then save | Exact save/readback, cancel unchanged, disabled hides and preserves, invalid fields rejected | Critical |
| FATE-03 | View GM/player rows, own/gift actions, ctrl/cmd add/remove, quantity dialog and cancel | Correct identity, amounts and visibility, no token dependency, no writes on cancel | Critical |
| FATE-04 | Overflow thresholds 0/3/10, toggle per/all, collapse, zoom, long names, narrow screen, keyboard, theme | No clipping/duplication, focus/tooltip correct, scoped styles, custom image visible | High |
| FATE-05 | Test each role NONE/SELF/ALL; direct API and transport requests, disabled ID, forged identity, unknown ID, negative/fractional/nonfinite/huge amount | Only authorized valid operations commit; no unauthorized store writes or privileged chat | Critical |
| FATE-06 | Spend to zero, try overspend, add at cap, unlimited, concurrent same-resource actions | No negative/overcap/lost update; correct actual delta | Critical |
| FATE-07 | Gift to offline player, simultaneous gifts, recipient full; simulate write failure | Both sides commit once or neither changes; conservation of totals; reject invalid self gift | Critical |
| FATE-08 | Retry same transaction, timeout after commit, stale request, GM disconnect/handoff, no active authority | Status lookup, idempotency, reject changed payload/stale revision; no duplicate/partial mint; clear unavailable state | Critical |
| FATE-09 | Chat template placeholders, blank, rapid same action, distinct source/target, notification failure | Correct safe messages from committed receipts only; message failure never repeats economy mutation | High |
| FATE-10 | Fresh V14 setup: verify default resource definitions, zero balances, image fallback, alternate icon | No legacy imports; exact editable defaults; missing art fallback, settings preserved | Critical |
| FATE-11 | Change defaults and balances; reload/restart; inspect old settings and flags | No reseed; exact quantity/config totals; legacy storage unchanged; only one writer | Critical |
| FATE-12 | Preview profile with deterministic injected randomness in unit tests, live independently rolled selected accounts; cancel | Auditable outcome, no writes until confirmation; no unapproved profiles | Critical |
| FATE-13 | Apply preview twice; revise balance or profile in between; cap/partial failure/recovery | Same roll, reviewed changes, applied once; history accurate; no duplicate grant | Critical |
| FATE-14 | Enable optional crit/fumble stats; no activity, increments, reset/decrease, missing module, missing player | Only qualified count deltas, flag unknown intervals; no counter mutation; base distribution still works | High |
| FATE-15 | Tools enabled/disabled, GM/player; verify toolbar registration and standalone settings entry | Single GM launch, denied player direct open/apply; no mandatory Tools dependency | High |
| FATE-16 | Restore native V14 test backup; disable Fate and verify legacy untouched | Exact reconciliation and no V13 changes; no stale balance loss | Critical |
| FATE-17 | Four-hour joint simulation: combat, scene changes, reconnect, multiple players, GM edits and awards | Stable state/history/visuals; no conflicts with other ZFT HUDs or core | Critical |
| FATE-18 | Unit/schema tests and reproducible archive; fresh install/update/revert through each intended channel | Complete files, correct version and id, legal notices and original hashes preserved | Critical |

Maps to ZRI UI-01, DATA-01, MULTI-01, ZFT-01, SIM-01, REC-01 and ENV gates. Additional cases after actual player configurations and API consumers are known.

## 11. Proposed repository coordination (not written)

- LuvacZantor/zft-fate develop-v14 at 9d787a8: after separate approval, revise README.md and docs/PLAN.md to reflect design decision, preserving prior plan at pinned SHA; add docs/SHARED-DICE-AUDIT.md and docs/DEVELOPMENT_HANDOFF.md (or approved canonical names) with evidence, implementation stages and blockers. Documentation only; no module manifest, version or code before implementation approval. If default-branch PROJECT_STATUS.md is needed as routing owner, separate main-only documentation authorization and verify links; never promote unfinished source.
- LuvacZantor/zri-infrastructure main projects/foundry-v14-migration/: after separate approval, revise Fate row in ZFT-MODULE-INVENTORY.csv, STATUS.md and ZFT-CONVERSION-ORDER.md to "planned V14 development / Shared Dice replacement"; add third-party shareddice row in COMPATIBILITY-MATRIX.csv with supplied 2.3.0/upstream support, local not tested, retain until Fate acceptance; expand Fate row ZFT-LIVE-TEST-CHECKLIST.md with planned cases and link evidence. Preserve existing Marching Order then Overland Travel sequence unless owner explicitly adds/reorders Fate; no change to 13/15 completion statistic while Fate remains future/planned. If later moved into active scope, denominator 16, committed candidates still 13 (81.25%) until new evidence. This is a proposal, not current migration status. No approval to delete upstream package, retag, release, install or modify live data.
- Next decision: test initial native build, review UI and permissions, confirm reward profile mechanics later. Local dev.1 implementation approved; no remote write, queue modification, import, or deployment approved.

## 12. Audit method and limitations

Uploaded archive verified with CRC and SHA-256, compared Git blob hash for all 18 files against upstream tag and release manifest digest; inspected scripts, settings, docs, template, CSS and license. All 11 JavaScript modules checked using node --check (Node 24.24.0); 3 JSON files parsed successfully; no unit tests packaged or upstream tree tests. Static imports are all local and reachable from main, with cycles through settings/UI/classes/utils; verify initialization order before extraction/refactor. No third-party runtime dependency in manifest. 1,814 JS lines, UIHandler largest 587 lines / 21,329 bytes, API 241, DiceType 238, settings menu 168, messages 168, QueryManager 132; 69-line nested CSS, 10 selector blocks manually reviewed with no repeated exact selector, no !important or media rules; no CSS parser available, no live render performed. Templates reference bundled template and Foundry generic footer, default core d20 SVG; docs screenshot source-only absent from runtime package. No dynamic executable import/fetch found; native APIs remain runtime dependencies. Build recipe upstream release workflow performs token substitution and ZIP inclusion, but not an independent reproducibility verification; no release binary equality claimed. No source executions except syntax parsing; static findings not live verified. Actual world, icons, client storage, Foundry authorization, installed module versions and external macros are not accessible; no baseline claims beyond source and owner report.

Official API references: [V14 User](https://foundryvtt.com/api/v14/classes/foundry.documents.User.html), [namespaced queries](https://foundryvtt.com/api/v14/variables/CONFIG.queries.html), [ClientSettings](https://foundryvtt.com/api/classes/foundry.helpers.ClientSettings.html), [Foundry setting scope](https://foundryvtt.com/article/settings/). API documentation guides design; actual 14.371 behavior still needs qualification.

## Appendix A. Supplied file inventory

R = runtime required; L = legal distribution requirement/protected reference; S = source/documentation-only (retain by default until approved packaging rule). All original bytes retained as protected source evidence. No mutable world data supplied.

| Path | Bytes | Classification | SHA-256 |
|---|---:|---|---|
| lang/cn.json | 3522 | R | c8e1f6eabccea61795f8af4bebd8ab61e108ef77d11c6613549d746b0869b03d |
| lang/en.json | 7295 | R | bf09443f066b3a9e564549510ab744976657aec5909854b925211d7bc4923f96 |
| LICENSE | 1072 | L | ee63dfbe7db812e5ebafbb1609b498de32e1a3affa98b52b4876ff4cef5dc1ab |
| module.json | 1433 | R | 910cd274115af241c677df5b04afa7a93182046145d1dee7995403daa32a1041 |
| README.md | 16970 | S | e56686da978671034994a79d2cd6e32c5faca554d9b9354bc4392f951e3a50e0 |
| scripts/applications/DiceTypesSettingMenu.mjs | 5936 | R | 9b764367c945493042ed9559ace5d12b7d45989b41559e689ff08318f85d0204 |
| scripts/classes/api.mjs | 10868 | R | e0bfcf1698525b8b1fab169c8c133de3b36967252c1a8a55cac6626d12614f70 |
| scripts/classes/DiceType.mjs | 9976 | R | bf9f0722006fbd9ec01c71895191311a33d7af6660fc4071204c639edd450e2e |
| scripts/classes/MessageHandler.mjs | 8802 | R | 68742e5789135164cef001e3ddfd8a9a2bf55bfb123dbf702335eedb0d31a77e |
| scripts/classes/QueryManager.mjs | 4424 | R | fb54e81589feba01c994e3f30a4f23deb67ce1fe2be469fb796cad17bf76c70f |
| scripts/classes/UIHandler.mjs | 21329 | R | eb6c5f9fce6ecf399be47ed58c600a4ff4e4a59e02a32454035533dc2a3edb0c |
| scripts/classes/UserHandler.mjs | 4214 | R | 8206cebcce18d0307311a5ff79a688f4ebedc9738f2b16adc018db3638cdbad5 |
| scripts/CONSTS.mjs | 118 | R | 07f072cb6b755a207bd7ffa915ca1bb8fe5e747453c6a9abf9936d048f724f46 |
| scripts/module.mjs | 456 | R | 004a9491a273cec70f8b79ecccfc7c2e21a92bababf4aedade0bfd7dcd806ac8 |
| scripts/settings.mjs | 3264 | R | f19f1062fd7669f2fe6efd9284ea07a881278a277cc4518b165b5480e085bdb6 |
| scripts/utils.mjs | 2461 | R | d8b5fdcfe1a64654fd29a2e16aecaceabb443e155f884ec1bd9afbdb1d07cd4c |
| styles/shareddice.css | 1438 | R | 0e1ad21b25278567b51c591debae0691377a7205071142a379de8f800c041287 |
| templates/DiceTypesSettingMenu.hbs | 3708 | R | 8754bf953b6d5dfcd6aad56b3111be62a9233c05137f511b51491a6ab847f563 |

**No-change declaration:** No Foundry implementation, remote repository write, source promotion, tag, release, module installation, migration, or live state modification performed. Only read-only inspection and this standalone proposal.
