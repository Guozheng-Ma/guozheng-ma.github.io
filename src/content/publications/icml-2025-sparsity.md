---
title: "Network Sparsity Unlocks the Scaling Potential of Deep Reinforcement Learning"
authors: ["Guozheng Ma","Lu Li","Zilin Wang","Li Shen","Pierre-Luc Bacon","Dacheng Tao"]
authorBoldIndices: [0]
equalContributionIndices: [0,1]
status: "published"
authorship: "co-first"
venue: "ICML"
venueFull: "International Conference on Machine Learning"
year: 2025
award: "Oral · Top 1%"
tldr: "Randomly pruning a network before training improves how deep RL scales."
figure: "/art/sparsity.webp"
areas: ["core-ml"]
themes: ["scalable-rl","plasticity-loss"]
thumbnail:
  src: "/research/icml-2025-sparsity.webp"
  width: 1200
  height: 584
  alt: "Width-scaling results on DMC Hard with SAC and DDPG, comparing dense and sparse networks."
themeColor: purple
links:
  bibtex: "/bibtex/icml-2025-sparsity.bib"
  pdf: "https://openreview.net/pdf?id=mIomqOskaa"
  code: "https://github.com/lilucse/SparseNetwork4DRL"
featured: true
featuredOrder: 3
---

## When more capacity stops helping

A larger network can represent more complex functions, but an RL agent must keep learning while its data and value targets change. More capacity is useful only if optimization can continue to reach it. Scaling a network that loses this ability may add parameters without improving behavior.

We investigate this gap using a deliberately simple intervention: **randomly remove connections before training, then keep the resulting sparse network fixed**. The question is whether connectivity itself helps explain why larger RL networks become difficult to train.

## Change connectivity, keep it fixed

Our starting point is SimBa, an architecture that already incorporates normalization and residual blocks to support RL training. Testing sparsity on this foundation asks whether it provides benefits beyond those architectural improvements.

One-shot random pruning samples a binary mask for each layer. During learning, the mask keeps the removed weights inactive; the surviving connections remain trainable. The main experiments allocate sparsity across layers using an Erdős–Rényi rule. There is no repeated pruning, regrowth, or search for a changing connectivity pattern.

This separates **architectural size** from **active parameter count**. A wide network with many missing connections can have the same number of trainable weights as a smaller dense network, yet organize those weights differently. The comparison asks which arrangement makes capacity more useful for learning.

## What the scaling curves reveal

The width-scaling figure above shows the central observation on challenging DeepMind Control tasks with SAC and DDPG: dense performance can flatten or decline as width increases, while appropriately sparse networks continue benefiting from larger architectures. The paper also studies depth and combined width–depth scaling.

Two comparisons matter. At matched parameter counts, larger sparse networks can outperform smaller dense ones. At matched architectural sizes, removing connections can improve performance despite reducing the number of trainable weights. Together, these results suggest that parameter count alone misses an important part of effective capacity.

Sparsity is not beneficial without limit. The sparsity sweeps show that aggressive pruning can hurt smaller networks, while larger networks tolerate and benefit from higher sparsity. The useful design choice is a combination of architecture size and sparsity, not a single pruning percentage for every network.

## Keeping capacity available during learning

The diagnostics investigate what changes alongside these returns. In large dense networks, the critic develops more dormant units and weaker gradient signals as training progresses. Large sparse networks mitigate these effects. The actor shows much less plasticity deterioration in these experiments, making the critic an especially informative place to look.

<figure class="project-supporting-figure">
  <a href="/research/details/sparsity-plasticity-diagnostics.webp" target="_blank" rel="noopener" aria-label="Open sparsity diagnostics at full size">
    <img src="/research/details/sparsity-plasticity-diagnostics.webp" width="2400" height="1267" loading="lazy" decoding="async" alt="Returns, actor and critic dormant ratios, and actor and critic gradient norms for small dense, large dense and large sparse networks on Humanoid Run and Dog Run with SAC and DDPG." />
  </a>
  <figcaption>Returns and plasticity diagnostics for three network configurations on Humanoid Run and Dog Run with SAC and DDPG. Sparse networks reduce critic dormancy and preserve stronger gradient signals in these experiments. <a href="https://proceedings.mlr.press/v267/ma25l.html">Original paper, Figure 5</a> · <a href="/research/details/sparsity-plasticity-diagnostics.webp" target="_blank" rel="noopener">Full-size figure ↗</a></figcaption>
</figure>

The analysis also examines feature rank, parameter growth, and gradient interference. Sparse networks use parameters more efficiently for representation and exhibit less interference between updates. These observations connect improved scaling to several aspects of optimization; they do not reduce the result to a single universal explanation.

## Beyond state-based control

The paper extends the study to visual and streaming RL. In visual control, widening the critic together with sparsity improves performance and helps preserve active units. Streaming experiments test learning without a replay buffer, where each arriving sample must be used immediately.

That setting also exposes a useful distinction: **fixed pruning is different from sparse initialization**. Setting weights to zero only at initialization allows them to become nonzero later. A fixed mask prevents those connections from returning. Both interventions show benefits in the reported streaming experiments, but they define different learning systems.

## What to take from this work

Before treating a scaling failure as evidence that extra capacity is unnecessary, test whether the learner can still use that capacity. This extends the lesson of our [plasticity study](/publications/iclr-2024-plasticity/): inspect the critic and the dynamics of learning, alongside final returns.

The released DeepMind Control implementation provides a concrete starting point for comparing dense and sparse actor–critic configurations. Compare both architectural size and active parameter count, and examine learning curves and plasticity diagnostics together. The results establish gains in learning and parameter efficiency; practical runtime savings depend on the sparse implementation and hardware.

## Resources

- [Conference paper and publication record](https://proceedings.mlr.press/v267/ma25l.html)
- [Code and DeepMind Control experiment configuration](https://github.com/lilucse/SparseNetwork4DRL)
- [ICML 2025 oral presentation](https://slideslive.com/39043986/network-sparsity-unlocks-the-scaling-potential-of-deep-reinforcement-learning)
- [Mila's ICML 2025 conference report](https://mila.quebec/en/news/mila-at-icml-2025-orals-posters-and-science-communication-training)
- [RLE Foundation announcement](https://rlevolution.org/posts/20250812_icml/)
