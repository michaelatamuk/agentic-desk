# MobileGym and similar projects

*As of 28 November 2026. This note is context for the MobileGym deck, not a claim about our roadmap. Scale figures are project-reported and change between paper versions.*

**One-line answer:** MobileGym is no longer alone. Several 2026 projects build simulated, resettable, programmatically judged mobile environments, and a larger group builds emulator or real-device benchmarks. The closest are **PhoneWorld**, **MobileGym++ / OpenMobile-2** and **MAI-Gym**; **CUA-Gym** is the same idea for web and desktop.

## The short version

- **Closest in idea:** PhoneWorld (real-app traces turned into Android mocks), MobileGym++ / OpenMobile-2 (a direct extension of MobileGym), AppSim-Bench (17 simulated apps, evaluation only), MAI-Gym (mock apps plus synthesis, mobile + desktop + web), GUI-Genesis (one synthesized web environment per task), CUA-Gym (web/desktop mock apps with a state API).
- **Same goal, different substrate:** AndroidWorld, MobileWorld, AndroidLab, SPA-Bench, A3, MobileBench-OL, LlamaTouch, B-MoCA, MobileAgentBench, AndroidArena and Mobile-Env run on emulators or real phones. They trade forkable state for realism.
- **Adjacent:** MobileRL and Android Coach are RL methods; UI-TARS, AutoGLM, GUI-Owl, MAI-UI, Mobile-Agent, UI-Venus and Step-GUI are models; AppWorld, WebArena, WebGym, OSWorld and CUA-Gym cover APIs, web and desktop.
- **MobileGym still differs** in being a browser-hosted, persistent multi-app phone with forkable JSON state, deterministic state-diff judging, hundreds of instances per server, and a reported sim-to-real retention result.

## 1. Simulated, resettable, verifiable mobile environments

These are the projects closest to MobileGym's actual bet: replace the phone with a controllable world, and make the outcome checkable from state rather than from a screenshot.

| Project | What it is | Scale | How it compares to MobileGym |
|---|---|---|---|
| **PhoneWorld** ([arXiv 2605.29486](https://arxiv.org/abs/2605.29486)) | Converts real-app interaction traces into runnable, resettable Android mock apps with programmatic verifiers | 34 apps / 16 domains; 120-task audited benchmark; 7,936-task pool; 3,354 verified trajectories | The nearest conceptual sibling. Same mock-app + reset + verifier + online-RL pitch, but builds native Android mocks from traces instead of a browser OS. No 400 MB / 3 s parallel-instance story. |
| **MobileGym++ / OpenMobile-2** ([arXiv 2610.14157](https://arxiv.org/abs/2610.14157)) | Extends MobileGym with commercial-style apps, cross-app workflows and app-native tools alongside the GUI | 35 apps; 215 tasks; 300+ tools; 12K SFT trajectories; 2K RL tasks; 110+ apps when combined with emulators | The most direct lineage project. More apps, more tasks and hybrid GUI + tool calling, but heavier and tied to a full training recipe. |
| **AppSim-Bench** ([arXiv 2609.07712](https://arxiv.org/abs/2609.07712)) | 17 simulated Chinese/English apps with controllable backend data and deterministic outcome checks | 557 tasks; 19 agents evaluated; best model about 50% | Same reproducibility goal, but evaluation only, and it runs on a native Android runtime rather than the browser. |
| **MAI-Gym** ([arXiv 2610.20939](https://arxiv.org/abs/2610.20939), [GitHub](https://github.com/Tongyi-MAI/MAI-Gym)) | All-in-one platform: mocked apps, synthesized apps and tasks, 10 benchmarks, online RL across mobile, computer and web | 49 resettable apps; 2,000 tasks; 20,000 parallel environments; trains MAI-Gym-9B | Much broader umbrella. Overlaps heavily on mock app + verifier + RL, but is not one lightweight browser tab and spans desktop and web too. |
| **GUI-Genesis** ([arXiv 2602.14093](https://arxiv.org/abs/2602.14093)) | Uses multimodal code models to synthesize lightweight web environments with code-native reward assertions | About 969 task-specific environments; about 10x lower latency than real apps | Same cheap-verifiable-environment idea, but each environment covers essentially one task trajectory, not a persistent multi-app world. |
| **CUA-Gym** ([arXiv 2605.25624](https://arxiv.org/abs/2605.25624), [Hub](https://github.com/xlang-ai/CUA-Gym-Hub)) | Co-generates (task, environment, reward) triples; 94 mock web apps plus 16 desktop apps behind a unified state API | 32,122 verified RLVR tuples; 110 environments | The web/desktop analogue of MobileGym's philosophy. Very close on state injection, reset, diffing and RL scale, but not mobile. |
| **OpenApps** (Ullrich et al., 2026) | Six FastHTML apps for measuring agent reliability | Small | Same lightweight philosophy, different goal: reliability measurement rather than a benchmark or RL platform. |
| **AppWorld** ([arXiv 2407.18901](https://arxiv.org/abs/2407.18901)) | Nine simulated apps with state-based evaluation over Python APIs | 750 tasks | The conceptual ancestor MobileGym cites: state-based, deterministic, sandboxed, but API-level rather than GUI. |
| **WebGym** (Bai et al., 2026) | 256 web environments for online RL | 256 environments | Web counterpart; uses a VLM reward rather than code judges. |

Also in this family: **UISim** and **ViMo**, which generate predicted screens rather than structured state. They scale visually but accumulate errors over long horizons, which makes them weaker for deterministic RL.

## 2. Emulator and real-device benchmarks

These are more realistic but generally cannot be cloned hundreds of times per machine. Many depend on emulator snapshots or instrumented open-source apps.

| Project | Scale | Distinction |
|---|---|---|
| **AndroidWorld** ([arXiv 2405.14573](https://arxiv.org/abs/2405.14573)) | 116 tasks / 20 open-source apps | The incumbent. Deterministic, emulator-based, now reported as saturating above 90%. MobileGym measures its efficiency against a Docker AndroidWorld instance: about 4.5 GB and 78 s versus about 400 MB and 3 s. |
| **MobileWorld** ([ACL 2026](https://aclanthology.org/2026.acl-long.278), [GitHub](https://github.com/Tongyi-MAI/MobileWorld)) | 201 tasks / 20 apps | Docker AVD plus self-hosted Mattermost, Mastodon and Mall4Uni; long-horizon, 62% cross-app, MCP-augmented and agent-user interaction tasks. Much harder than AndroidWorld, much heavier than MobileGym. |
| **AndroidLab** ([arXiv 2410.20526](https://arxiv.org/abs/2410.20526)) | 138 tasks / 9 apps | Standard emulator training ground; used by MobileRL. |
| **SPA-Bench** | About 340 tasks / 60+ apps | Real-device Chinese apps; broad but slow and less reproducible. |
| **A3 / Android Agent Arena** ([ACL 2026 Findings](https://aclanthology.org/2026.findings-acl.184.pdf)) | 100 tasks / 20 apps | Essential-state procedural evaluation on real apps, not resettable mocks. |
| **MobileBench-OL** ([ACL 2026 Findings](https://aclanthology.org/2026.findings-acl.668.pdf)) | 1,080 tasks / 80 apps | Large Chinese real-world suite. |
| **LlamaTouch** | 496 tasks / 57 apps | Real-device, multi-path evaluation. |
| **B-MoCA** | 131 tasks / 15 apps | Dementia and cognitive-accessibility focus. |
| **MobileAgentBench** | 100 tasks / 10 apps | Earlier, smaller agent benchmark. |
| **AndroidArena** | 221 tasks / 13 apps | Early dynamic Android benchmark. |
| **Mobile-Env** | 74 tasks / 5 apps | One of the first open mobile GUI agent platforms. |

Mostly offline datasets and trajectory corpora, not resettable environments: **AITW**, **AndroidControl**, **GUI-Odyssey**, **AMEX**, **Mobile-Bench** and **Mobile-Bench-v2**.

## 3. Adjacent work

### RL methods and models

- **MobileRL** ([ICLR 2026](https://proceedings.iclr.cc/paper_files/paper/2026/hash/3b6aaffec941f98930753fa6d6de7263-Abstract-Conference.html), [GitHub](https://github.com/THUDM/MobileRL)) — AdaGRPO; strong results on AndroidWorld and AndroidLab; trains on emulators.
- **Android Coach** ([arXiv 2604.07277](https://arxiv.org/abs/2604.07277)) — single-state/multiple-action online RL; reports 1.4x the efficiency of PPO and GRPO.
- **UI-TARS / UI-TARS-2, AutoGLM, GUI-Owl, MAI-UI, Mobile-Agent-v3, UI-Venus, Step-GUI** — the model side; several appear on MobileGym's leaderboard.
- **EMPO, ARPO, MobileGUI-RL, PhoneBuddy** — multi-turn RL and real-app/mock-app training recipes.
- **Droidrun, Appium, Maestro, mobile-mcp** — practical phone automation and control, not benchmarks.

### Web and desktop analogues

- **WebArena / VisualWebArena / WorkArena / BrowserGym** — controllable web benchmarks.
- **WebGym, AutoWebWorld, InfiniteWeb** — web environment synthesis and online RL.
- **OSWorld, OSWorld-Verified, macOSWorld** — desktop environments.
- **CUA-Gym** — the largest open verifiable web/desktop RLVR corpus, listed above.
- **Gym-Anything** — turns real software into gym-like environments with VLM rewards.

## 4. Where MobileGym sits

What MobileGym does that most others do not:

- **Browser-hosted, no emulator or KVM.** One server hosts hundreds of instances at about 400 MB and 3 s each.
- **One persistent multi-app OS.** 12 daily apps plus 16 system apps, with a launcher, settings, permissions and cross-app intents, not isolated app mocks.
- **Forkable JSON as the primitive.** Snapshot, inject, diff, detect side effects and derive a dense reward from the same object.
- **Sim-to-real evidence.** A reported 95.1% retention of the simulation gain on a real Redmi Note 12 Turbo.

What others do more of:

- **PhoneWorld** reconstructs behaviour from real traces, so its apps may be closer to production.
- **MobileGym++ / OpenMobile-2** has more apps, more tasks and hybrid GUI + native-tool actions.
- **MAI-Gym** has far more scale (20,000 environments), cross-platform coverage and app/task synthesis.
- **CUA-Gym** has a much larger verified corpus (32,122 tuples) and a proven web/desktop transfer story.
- **MobileWorld** has harder realistic tasks and MCP/agent-user interaction.
- **AndroidWorld** remains the common reference point, even as it saturates.

**Watch list:** PhoneWorld, MobileGym++ / OpenMobile-2 and MAI-Gym. The first has the same pitch, the second is the direct extension, and the third is the larger umbrella that could absorb the niche.

## Sources

- MobileGym paper: <https://arxiv.org/abs/2605.26114>
- MobileGym project: <https://mobilegym.dev>
- PhoneWorld: <https://arxiv.org/abs/2605.29486>
- OpenMobile-2 / MobileGym++: <https://arxiv.org/abs/2610.14157>
- AppSim-Bench: <https://arxiv.org/abs/2609.07712>
- MAI-Gym: <https://arxiv.org/abs/2610.20939>
- GUI-Genesis: <https://arxiv.org/abs/2602.14093>
- CUA-Gym: <https://arxiv.org/abs/2605.25624>
- MobileWorld: <https://aclanthology.org/2026.acl-long.278>
- AndroidWorld: <https://arxiv.org/abs/2405.14573>
- AndroidLab: <https://arxiv.org/abs/2410.20526>
- MobileRL: <https://github.com/THUDM/MobileRL>
- Android Coach: <https://arxiv.org/abs/2604.07277>
- AppWorld: <https://arxiv.org/abs/2407.18901>
