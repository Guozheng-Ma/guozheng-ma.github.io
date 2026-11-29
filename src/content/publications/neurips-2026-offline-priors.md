---
title: "Beyond One-Size-Fits-All: Diagnosis-Driven Online Reinforcement Learning with Offline Priors"
authors: ["Guozheng Ma","Lu Li","Zilin Wang","Pierre-Luc Bacon","Dacheng Tao"]
authorBoldIndices: [0]
equalContributionIndices: []
status: "accepted"
authorship: "first"
venue: "NeurIPS"
venueFull: "Neural Information Processing Systems · Position track"
year: 2026
tldr: "Let deployment evidence guide how online learners use and adapt their offline priors."
figure: "/art/plasticity.webp"
areas: ["core-ml"]
themes: ["rl-post-training"]
thumbnail:
  src: "/research/neurips-2026-offline-priors.webp"
  width: 1200
  height: 570
  alt: "Diagram comparing online reinforcement learning from scratch with learning supported by offline data, policies, representations, and models."
themeColor: teal
links:
  bibtex: "/bibtex/neurips-2026-offline-priors.bib"
  pdf: "https://openreview.net/pdf?id=XZmIeAgd6e"
featured: true
featuredOrder: 1
---

## When should prior knowledge change?

Online reinforcement learning often begins with something worth keeping: a pretrained policy, an offline dataset, a simulator, or a learned model. This knowledge makes useful behavior possible with less interaction. It also creates a difficult decision: how strongly should the learner continue to depend on it?

A policy may perform well yet restrict improvement. A dataset may ground learning on one task and misdirect it on another. This position paper asks what knowledge would make those decisions better.

## Three roles for offline priors

We organize prior knowledge by **how it enters online learning**, separating choices often bundled under a method's name.

| Role | How the prior is used | Example |
| --- | --- | --- |
| Initialization | Sets where optimization starts. | A pretrained policy or representation. |
| Reference | Anchors the learning objective to existing behavior or values. | A reference-policy penalty or conservative value constraint. |
| Auxiliary | Supplies experience or signals alongside direct interaction. | Retained offline data, model rollouts, or learned rewards. |

These are functional roles. The same dataset can supply replay transitions or define behavior to stay close to. A method may use several roles simultaneously, and changing one can alter the value of another. Naming the roles makes it possible to ask which source of knowledge is helping, through which mechanism, under which conditions.

## Knowledge with uncertain boundaries

We call an offline prior a **bounded commitment**: valuable knowledge whose scope of validity is uncertain in the deployment setting. The learner can benefit from it without knowing exactly where its guidance will stop being useful.

This creates a persistent tension. Strong reliance can preserve competence while limiting exploration or adaptation. Weaker reliance can enable improvement while discarding knowledge that remains useful elsewhere. The boundary also shifts as the agent gains experience: a constraint that stabilized early learning may later prevent progress.

The learner's relationship with prior knowledge must therefore be considered throughout training.

## The same choice can reverse

The controlled offline-to-online experiments isolate three decisions: use offline-trained initialization or reset the network; retain or remove conservative value penalties; and keep or discard offline data during online learning.

For each decision, the paper presents settings where stronger reliance helps and settings where it hurts. The initialization comparison, for example, pairs HalfCheetah with random offline data and Kitchen with complete demonstrations. Reference and auxiliary comparisons hold the other prior roles in place, making the effect of the selected decision easier to inspect.

These reversals explain why an aggregate ranking can be difficult to transfer to a new deployment. It summarizes performance under particular conditions, while hiding which features of the prior and task made each choice appropriate. The paper connects this pattern to evidence from foundation-model post-training and embodied learning; those connections support the broader argument, rather than constituting a single experiment across all domains.

## Turn interaction into diagnostic evidence

We advocate two complementary capabilities. **Flexibility across deployments** starts with assessing the match between prior and task: data coverage, policy quality, or model accuracy can inform the initial configuration. **Adaptivity during learning** requires checking whether that assessment still holds as online experience accumulates.

The interaction stream can inform both policy improvement and diagnosis. Do predicted values agree with observed outcomes? Does retained data still cover behavior relevant to the learner? Is a reference constraint still providing useful guidance? Such evidence could inform whether to preserve, relax, or revise reliance.

This is a research agenda. The paper does not supply a universal monitor or a validated rule for every prior type. It identifies useful outputs for future work: signals that predict when a choice helps or hurts, tests of prior–deployment match, and mechanisms that turn those signals into adaptation decisions.

## What to take forward

A practical starting point is to state explicitly which priors a method uses and what assumptions make each useful. Then design comparisons that can reveal both benefits and failure conditions. This makes a result more reusable than a score alone.

Our [DAWN study](/publications/icml-2026-residual/) offers a related example of diagnosis leading to a targeted intervention: base-policy experience grounds a new critic before refinement proceeds. The broader lesson here is to make the conditions of success part of the research contribution, so that understanding survives changes in algorithms and benchmarks.

## Resources

- [Accepted NeurIPS 2026 position paper](https://openreview.net/pdf?id=XZmIeAgd6e)
- [Open-access manuscript and version record](https://arxiv.org/abs/2606.25527)
