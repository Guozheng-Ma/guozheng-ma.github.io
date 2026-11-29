---
title: "What Makes Value Learning Efficient in Residual Reinforcement Learning?"
authors: ["Guozheng Ma","Lu Li","Haoyu Wang","Zixuan Liu","Pierre-Luc Bacon","Dacheng Tao"]
authorBoldIndices: [0]
equalContributionIndices: []
status: "published"
authorship: "first"
venue: "ICML"
venueFull: "International Conference on Machine Learning"
year: 2026
award: "Spotlight · Top 2.2%"
tldr: "Helping residual RL critics learn from a pretrained policy and recognize small action corrections."
figure: "/art/plasticity.webp"
areas: ["embodied-ai","core-ml"]
themes: ["rl-post-training","efficiency"]
thumbnail:
  src: "/research/icml-2026-residual.webp"
  width: 1200
  height: 580
  alt: "Success-rate curves for DAWN, Policy Decorator, and vanilla residual RL on ManiSkill and Adroit."
themeColor: teal
links:
  bibtex: "/bibtex/icml-2026-residual.bib"
  pdf: "https://openreview.net/pdf?id=tSMZHXtJwZ"
  code: "https://github.com/Guozheng-Ma/DAWN"
featured: true
featuredOrder: 2
---

## A capable policy needs feedback

A pretrained policy can bring a robot close to success and still miss the final correction: aligning a peg, adjusting a grasp, or recovering from a small deviation. Residual reinforcement learning freezes that policy and learns a bounded action correction through interaction. This protects useful behavior, yet learning the correction can remain surprisingly expensive.

The policy already has experience; its critic does not. We investigate what happens when a randomly initialized value learner must immediately guide precise improvements around a capable base policy.

## Anchor value before refining behavior

A critic supplies the learning signal that tells the residual policy which corrections are promising. Initially, it has little basis for assigning values near the base policy's behavior. Incorrect estimates can therefore steer the residual away from useful actions before value learning catches up.

The first experiment separates **collecting useful data** from **training the critic in advance**. Collecting transitions with the frozen base policy and retaining them in replay provides a value anchor. The critic learns from these transitions alongside new experience once joint training begins. Below, removing this anchor causes severe failure on PegInsertionSide; increasing the initial data improves sample efficiency across the three tasks.

<figure class="project-supporting-figure">
  <a href="/research/details/dawn-warmup-data.webp" target="_blank" rel="noopener" aria-label="Open warmup-data experiment at full size">
    <img src="/research/details/dawn-warmup-data.webp" width="1980" height="446" loading="lazy" decoding="async" alt="Success-rate curves on PegInsertionSide, TurnFaucet and PushChair for 0K to 40K warmup transitions, followed by a comparison of midpoint success rates." />
  </a>
  <figcaption>Warmup transitions collected with the base policy improve sample efficiency in three ManiSkill tasks. The right panel compares success rates at each task’s training midpoint. Eight random seeds with 95% confidence intervals. <a href="https://proceedings.mlr.press/v306/ma26s.html">Original paper, Figure 2</a> · <a href="/research/details/dawn-warmup-data.webp" target="_blank" rel="noopener">Full-size figure ↗</a></figcaption>
</figure>

Explicit critic pre-training behaves differently. In the studied SAC setup, holding the residual policy fixed during warmup can allow the entropy term to dominate bootstrapped targets and corrupt value estimates. Useful initial experience and additional critic-only updates are therefore separate design decisions.

## Make small corrections visible

The second obstacle remains even with grounded values. The critic receives the executed action: the base action plus a small, scaled residual. The component responsible for improvement can be dwarfed by the component that stays fixed. A critic that barely responds to a correction cannot provide a useful gradient for learning it.

We test normalization as an architectural response. On PegInsertionSide, the analysis tracks both the critic's sensitivity to residual actions and the value difference it assigns to adding the residual. Normalized critics become more responsive on both measures. Layer Normalization and Hyperspherical Normalization improve learning; DAWN uses Layer Normalization as its simple default.

## Two changes, one method

**DAWN — Data-Anchored Warmup and Normalization —** combines the two interventions:

| Bottleneck | Intervention | Intended effect |
| --- | --- | --- |
| An uninformed critic near competent behavior | Seed replay with base-policy transitions. | Ground values where refinement begins. |
| Small residuals within larger actions | Apply Layer Normalization in the critic. | Make residual improvements distinguishable. |

The base policy remains frozen. Initial transitions are collected through interaction, so the method does not require an existing collection of reward-labeled demonstrations. The paper also compares scalar regression with distributional value objectives: the richer objectives do not improve on the simpler baseline in these experiments once critic sensitivity is addressed.

## Evidence and its scope

The evaluation includes ManiSkill and Adroit, Diffusion Policy and BeT base policies, and state and visual observations. The headline figure aggregates three tasks from each benchmark with Diffusion Policy: DAWN reaches comparable final performance with approximately **5× faster convergence in environment interactions** than the compared methods. Its horizontal axis normalizes training progress across tasks.

Ablations remove the data anchor or critic normalization separately; both removals reduce learning efficiency. These experiments support complementary mechanisms within the tested residual-learning setup. The reported gain concerns sample efficiency on these benchmarks, and its size depends on the task, base policy, and comparison.

## What to take forward

When refining a pretrained policy, inspect the quality of its feedback as carefully as the policy itself. The reusable questions are concrete: does the critic have relevant experience near the base behavior, and can it distinguish the corrections that the actor is allowed to make?

This connects to our [study of plasticity in visual RL](/publications/iclr-2024-plasticity/): both locate an important bottleneck in the critic, although the failure mechanisms differ. Here, data collection and representation sensitivity provide targeted ways to improve that feedback. The code exposes those choices for reproduction and further study.

## Resources

- [Conference paper and publication record](https://proceedings.mlr.press/v306/ma26s.html)
- [DAWN implementation and experiment instructions](https://github.com/Guozheng-Ma/DAWN)
- [Chinese author explainer — AI TIME, available as a repost](https://www.10100.com/article/149141870)
