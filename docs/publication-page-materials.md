# Six selected publication pages: source audit

Date: 2026-11-29
Scope: the six accepted/published first or co-first-authored papers currently selected on the homepage. Preserve author order, honors, routes, homepage interaction, and unrelated local drafts. Add Homepage resources to the six selected cards and catalogue; remove redundant publication-status and author-role badges globally. Show original publication-time affiliations on the six project pages.

## Page structure

Use the existing Inter / Source Serif 4 typography and light/dark palette. Each page should have a complete scholarly header, one clear research question, three concise takeaways, readable method and evidence sections, original figures with sources and full-size access, a materials directory, and a citation. Use native anchor navigation and responsive layouts. Keep technical evidence distinct from illustrative explanation. Show resources only when an actual URL is available.

## Verified source map

| Page | Primary sources | Additional material |
| --- | --- | --- |
| Offline Priors · NeurIPS 2026 | Existing accepted-paper record and figure; OpenReview XZmIeAgd6e; author-provided manuscript | No public poster or talk verified |
| DAWN · ICML 2026 | PMLR 306 ma26s; author-provided 33-page conference PDF; official DAWN repository | Author's AI TIME article, available as a credited Chinese repost |
| Network Sparsity · ICML 2025 | PMLR 267 ma25l; official SparseNetwork4DRL repository | ICML oral video on SlidesLive; Mila conference report; RLE Foundation announcement |
| Visual RL Augmentation Survey · IJCV 2025 | Springer DOI 10.1007/s11263-025-02472-w; arXiv 2210.04561; official DA-in-visualRL repository | Curated literature collection and taxonomy |
| Revisiting Plasticity · ICLR 2024 | ICLR proceedings; arXiv 2310.07418v3; official Adaptive-Replay-Ratio repository | Existing AI TIME Bilibili recording and WeChat article |
| Learning Better with Less · NeurIPS 2023 | NeurIPS proceedings; arXiv 2305.16379; official CycAug repository | Original augmentation animation and DMC/CARLA implementation |

## Content direction

### Offline Priors
Question: when should an online learner rely on its prior knowledge, and when should it revise that reliance?
Explain prior types, deployment mismatch, and the paper's diagnosis-driven research agenda. Present bounded commitments and two-sided tensions as the paper's position, not as universal empirical laws. Use the existing agent/environment figure. Do not publish an anonymous submission draft or claim an implemented universal diagnostic algorithm.

### DAWN
Question: why can a capable frozen policy still be slow to refine?
Separate cold-start value learning from structural action-scale mismatch. Explain base-policy transitions in the replay buffer and critic Layer Normalization. Use the existing benchmark curves with the context that the headline approximately 5× result comes from the paper's aggregate Diffusion Policy experiments on three ManiSkill and three Adroit tasks; it is not an unconditional speedup or wall-clock claim.
Correct a misleading sentence in the Chinese repost: the method does not need pre-collected reward-labeled demonstrations; this does not mean ordinary RL transitions have no reward information.
Primary conference record: https://proceedings.mlr.press/v306/ma26s.html
Code: https://github.com/Guozheng-Ma/DAWN
Author-written Chinese article (credited repost, not original publisher URL): https://www.10100.com/article/149141870

### Network Sparsity
Question: can a larger RL network remain trainable?
Explain one-shot random pruning before training and a fixed sparse connectivity pattern. Connect parameter efficiency with plasticity and gradient interference. Avoid implying measured GPU wall-clock or sparse-kernel speedups.
Conference record: https://proceedings.mlr.press/v267/ma25l.html
Code: https://github.com/lilucse/SparseNetwork4DRL
Oral video: https://slideslive.com/39043986/network-sparsity-unlocks-the-scaling-potential-of-deep-reinforcement-learning
Mila report: https://mila.quebec/en/news/mila-at-icml-2025-orals-posters-and-science-communication-training
RLE announcement: https://rlevolution.org/posts/20250812_icml/

### Visual RL Augmentation Survey
Question: what should be augmented, and how should augmented data enter learning?
Organize around augmentation targets, use in the learner, and evaluation goals. Cover observation/transition/trajectory augmentation and implicit/explicit regularization, separated representation learning, and task-agnostic learning. Distinguish sample efficiency from generalization. Label the GitHub resource as a literature collection, not an implementation.
Journal publication date is 28 July 2025; the initial arXiv preprint was released in 2022.
Journal: https://link.springer.com/article/10.1007/s11263-025-02472-w
Open version: https://arxiv.org/abs/2210.04561
Collection: https://github.com/Guozheng-Ma/DA-in-visualRL

### Revisiting Plasticity
Question: where and when does visual RL lose its ability to learn?
Use Data / Modules / Training stages as the narrative. Explain augmentation, critic plasticity, and early intervention. Describe Adaptive Replay Ratio using critic fraction of active units as a diagnostic proxy rather than treating it as a complete definition of plasticity.
Paper: https://arxiv.org/html/2310.07418v3
Code: https://github.com/Guozheng-Ma/Adaptive-Replay-Ratio
Talk: https://www.bilibili.com/video/BV1RF4m157Uh/
Existing Chinese article: https://mp.weixin.qq.com/s/OqADRb3l2gBsDuxv1H1QeA

### Learning Better with Less
Question: which properties make visual augmentation useful for RL?
Separate transformation hardness and spatial diversity; explain Random PadResize and temporal cycling of augmentation types. Use the original method diagram and link to the repository's animation. Explain DMC and CARLA evidence without implying all strong augmentations or all fusion strategies are universally harmful.
Proceedings: https://proceedings.neurips.cc/paper_files/paper/2023/hash/bc26087d3f82e62044fc77752e86737e-Abstract-Conference.html
Code and animation: https://github.com/Guozheng-Ma/CycAug

## Editorial approach

Reference: https://jstranghoener.github.io/blog/robotic-weight-space-programming/

Borrow the reference’s progression from a concrete failure to a diagnosis, an intervention and evidence. Each page is a durable research explainer, not a launch announcement. Keep publication dates and original experimental context explicit; avoid carrying historical state-of-the-art language into present-day claims. Readers should leave with a reusable research insight and a clear understanding of its scope.

| Paper | Story to remember | Evidence that carries the explanation |
| --- | --- | --- |
| Offline Priors | Prior knowledge changes what an online learner must diagnose | Original interaction diagram and prior-role comparison |
| DAWN | A good policy can still have an uninformed, insensitive critic | Aggregate results and warmup-data ablation |
| Sparsity | Added capacity helps only if it remains trainable | Width scaling and module-level plasticity diagnostics |
| Survey | Choosing a transformation and using it in learning are separate decisions | Original taxonomy and practical evaluation distinctions |
| Plasticity | Locate the failure by data, module and training stage | Original actor/critic intervention experiments |
| CycAug | Diversity has a spatial design and a temporal schedule | Original method diagrams and benchmark curves |

Reading typography follows the existing approved Blog: desktop body 18px/1.68, H2 24px; mobile body 17px/1.68, H2 23px. The summary uses body scale rather than display type; the secondary table of contents uses 13px text and short section titles.

## Retrieval notes and verification

- Library title searches for poster and 海报 found no matching named poster file. This does not establish that no poster exists.
- Official conference Downloads pages list the relevant papers; direct virtual pages were blocked by robots.txt in the search service. No poster download URL has been inferred.
- Existing WeChat and Bilibili URLs were retained from the maintained source; automated opening was blocked, so playback and article availability still require browser verification.
- The accepted NeurIPS 2026 record is retained. OpenReview requested browser verification and its arXiv URL was unavailable to the search service. The local named-author arXiv manuscript (2606.25527v1) was read for the argument and publication-time author affiliations. The page presents its research agenda as a position, without adding unverified empirical results.
- Implemented the six expanded narratives, compact takeaway summaries, original figures and supporting experiments, native section navigation, author affiliations, and copyable citations. Three supplemental figure assets and extraction provenance are documented in `publication-detail-figures.md`.
- Final local Astro build: 34 pages; 782 local resource/link/anchor references checked, with no missing targets, nested anchors, or images missing alt text. Six project pages contain affiliations, section navigation, and citations. Homepage and catalogue links retain their original filtering and carousel behavior.
- Browser inspection verified the desktop dark layout, original figures, compact typography, publication-time affiliations, and native section navigation. At 320px, the header and affiliations wrap, body content remains within the viewport, and wide tables scroll within their own area. Local file previews cannot verify production delivery of every resource; deployed pages are checked after publication.
- Scientific review checked numerical claims and mechanisms against original papers and released code: DAWN’s scoped ≈5× sample efficiency, prior-role reversals, fixed sparse masks versus sparse initialization, CycAug’s scoped CARLA comparison, and Adaptive RR’s two-stage schedule.
- Reference typography was verified from the reference author’s public source: `jstranghoener/jstranghoener.github.io`, `blog/robotic-weight-space-programming/index.html`.
