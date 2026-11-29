# Supporting figures for publication pages

Prepared 2026-11-29 from the author's local copies of the original papers. These three figures complement the existing overview images in `public/research/`. Each is an intact figure crop: original panels, labels, axes, legends, plotted data and uncertainty shading are preserved. No graph was redrawn, reconstructed, recolored or generated.

## Asset inventory

| Publication | Public asset | Dimensions | File size | Original reference |
| --- | --- | --- | --- | --- |
| What Makes Value Learning Efficient in Residual Reinforcement Learning? | `/research/details/dawn-warmup-data.webp` | 1980 x 446 | 109,806 bytes | Figure 2, PDF page 3 |
| Learning Better with Less: Effective Augmentation for Sample-Efficient Visual Reinforcement Learning | `/research/details/cycaug-learning-curves.webp` | 1980 x 569 | 134,966 bytes | Figure 8, PDF page 8 |
| Network Sparsity Unlocks the Scaling Potential of Deep Reinforcement Learning | `/research/details/sparsity-plasticity-diagnostics.webp` | 2400 x 1267 | 381,918 bytes | Figure 5, PDF page 6 |

The wider sparsity asset retains enough resolution to inspect the five diagnostic columns at full size. A link to the original paper or full-size image should remain available when displaying these charts at narrow widths.

## Suggested accessible descriptions and captions

### DAWN: warmup data

- **Alt:** Success-rate curves on PegInsertionSide, TurnFaucet and PushChair for 0K to 40K warmup transitions, followed by a comparison of midpoint success rates.
- **Caption:** Warmup transitions collected with the base policy improve sample efficiency in three ManiSkill tasks. The right panel compares success rates at each task's training midpoint. Original paper, Figure 2; eight random seeds with 95% confidence intervals.
- **Narrative placement:** After the explanation of warmup data as a value anchor. This is a data-quantity ablation, not the explicit critic pre-training experiment.
- **Source PDF:** `/Users/mgz/Workspace/Homepage-old/preview/all-publications-2026-11-06/residual-published.pdf`
- **Publication record:** https://proceedings.mlr.press/v306/ma26s.html
- **Source SHA-256:** `82f85138e838b53bfba3782c6736633b4df2e1ba765a1a0c730bdf32812ebb7c`
- **Asset SHA-256:** `e220c6be142f1ddad706a1002d234264f4a1b9035f395b098421c8d4972774b7`

### CycAug: learning curves

- **Alt:** Episode-return curves compare PadCrop, Random PadResize and Cycling Augmentation on Finger Turn Hard, Hopper Hop, Quadruped Run and Walker Run.
- **Caption:** Cycling Augmentation improves learning on four representative DeepMind Control tasks compared with PadCrop and Random PadResize. Original paper, Figure 8; the DrQ-v2 curves are adopted from its original paper.
- **Narrative placement:** After the method description, as evidence connecting the augmentation schedule to sample efficiency. Preserve the note about the provenance of the DrQ-v2 baseline.
- **Source PDF:** `/Users/mgz/Workspace/Homepage-old/preview/all-publications-2026-11-06/neurips2023.pdf`
- **Published PDF:** https://proceedings.neurips.cc/paper_files/paper/2023/file/bc26087d3f82e62044fc77752e86737e-Paper-Conference.pdf
- **Source SHA-256:** `900d051f3ecfbe44c8ebbebe91d748b26f83f0c2a8fb25f4a85d907ebd3af530`
- **Asset SHA-256:** `d62cf74a3a2adc202794a0e700c1a46b1d2bee94ac039ec43593a8b339a89bd0`

### Sparsity: plasticity diagnostics

- **Alt:** Returns, actor and critic dormant ratios, and actor and critic gradient norms for small dense, large dense and large sparse networks on Humanoid Run and Dog Run with SAC and DDPG.
- **Caption:** Returns and plasticity diagnostics for three network configurations on Humanoid Run and Dog Run with SAC and DDPG. The sparse networks reduce critic dormancy and preserve stronger gradient signals in these experiments. Original paper, Figure 5.
- **Narrative placement:** Alongside the explanation of why extra capacity can become ineffective during online learning. Describe these as observed diagnostics in the evaluated configurations, rather than a universal guarantee about sparse networks.
- **Source PDF:** `/Users/mgz/Workspace/Homepage-old/preview/all-publications-2026-11-06/icml2025-sparsity.pdf`
- **Publication record:** https://proceedings.mlr.press/v267/ma25l.html
- **Source SHA-256:** `8522614e21be35f5ff7e29e394b2c4b67b0d7b15bb56132fac5df3e991bcd722`
- **Asset SHA-256:** `2b55534cb31625fce98e6642142f9408ef56850e1bb17f5f21aa40d9c09700d2`

## Extraction and verification

Poppler rendered the selected PDF pages to RGB PNG using `pdftoppm -f PAGE -l PAGE -scale-to 4800 -png -singlefile`. Crop positions were selected from complete 1600-pixel-high page previews and scaled to the actual high-resolution page dimensions. Pillow cropped the rendered pixels, downsampled with Lanczos, added a 16-pixel white border, and encoded WebP with quality 94 and method 6.

| Asset | Crop on 1600-high preview `(left, top, right, bottom)` | Crop on 4800-high render | Maximum content width |
| --- | --- | --- | --- |
| `dawn-warmup-data.webp` | `(108, 122, 1097, 332)` | `(324, 366, 3290, 996)` | 1948 |
| `cycaug-learning-curves.webp` | `(215, 1065, 1020, 1287)` | `(645, 3195, 3059, 3861)` | 1948 |
| `sparsity-plasticity-diagnostics.webp` | `(109, 122, 1095, 636)` | `(327, 366, 3284, 1908)` | 2368 |

All three complete PDF pages and final WebP assets were visually inspected. The crops include complete titles, task and algorithm labels, axis labels, ticks and exponents, legends and uncertainty bands. Running headers and surrounding prose are excluded; captions are supplied as accessible page text. The narrow spacing between some adjacent DAWN tick labels is present in the original figure and has not been altered.
