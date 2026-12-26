# ZFT Fate
**14.0.0-dev.2** | Foundry V14 development candidate; local validation only.

Fix: resource icon mouse events isolated from native player-row actions. Approved dev.1 icon styling unchanged.

Native user-account resource manager, intended to replace Shared Dice. No required modules or game system; planned reward engine/integrations are not implemented here. Target lab: Foundry 14.371 / D&D5e 6.1.2. No V13 support claim.

## Install and first launch
Use independent V14 test world and one active full GM browser session. Back up V14 world. Extract the complete manual ZIP into Data/modules; ensure Data/modules/zft-fate/module.json. Restart Foundry to discover package. Disable Shared Dice in the test world before enabling ZFT Fate. Do not uninstall or modify Shared Dice or V13.
Open Configure Settings > Module Settings > ZFT Fate > Open Fate Manager. Resource Types shows editable default settings. Defaults are fresh and zero balances; no import, no user ID copy. Both custom paths reference existing zantors-image-assets. If unavailable the native d20 placeholder displays; select an alternative through Browse images or type a path. The asset module need not be enabled if files are served; artwork is not included or overwritten.

| Resource | Cap | Gift | Default icon |
|---|---:|---|---|
| Fate Coins | 10 | Yes | modules/zantors-image-assets/images/icons/shared_dice/fatecoin_icon.webp |
| Fate Dice | 2 | No | modules/zantors-image-assets/images/icons/shared_dice/fate_die.webp |

Click own HUD icon to request spending; click another user's gift-enabled icon to request gifting. Ctrl/Cmd click adds, Ctrl/Cmd right click removes where role permits; +/- keyboard opens edit quantity. Right-click ordinary usable icon opens quantity dialog. GM manager updates offline accounts. Resource type disable hides it but preserves balances; reduce cap only after resolving over-limit holdings. Additional resource types can be created; deletion intentionally deferred.
**Temporary dev.1 limitation:** all non-GM actions require explicit active GM approval in Requests; one pending request per user. No automatic privileged transport is shipped. Stale requests must be dismissed/resubmitted; GM transaction queue is local to one browser only. World setting permission enforcement and user-flag ownership require live qualification; never use in production until verified. Same-GM multi-tab/failover races not supported by dev.1. Manager history shows latest 100; full receipts retained, hard stop at 5,000 rather than silently pruning. Chat grouping is in-memory, failed or lost chat never retries ledger changes; durable notification recovery not implemented. History is stored in a potentially player-readable world setting: do not store private information. Role edits validate at transaction layer. Player API can submit requests but not directly commit through module.
Settings are persisted in zft-fate.economy; per-user request flag zft-fate.request holds requests only. Client confirmation, overflow and log preferences are independent; message delay world scope. No legacy flags/settings read/written. No roll/reroll automation.
Public API: game.modules.get("zft-fate").api.getTypes(), getBalance(userId,typeId), request(action,targetId,typeId,amount), openManager(), inspect(). No legacy namespace aliases. Read-only inspect includes core/system/version, resource IDs, revision, receipt count. 
See docs/DEVELOPMENT_HANDOFF.md, docs/PLAN.md and docs/V14-TESTING.md. Original plan and README retained at Git base and docs/history. Shared Dice by Belodri, MIT reference; exact original archive retained in source checkpoint only; LICENSE-SharedDice included. No artwork redistribution.
