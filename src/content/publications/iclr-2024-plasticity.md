---
title: "Revisiting Plasticity in Visual Reinforcement Learning: Data, Modules and Training Stages"
authors: ["Guozheng Ma","Lu Li","Sen Zhang","Zixuan Liu","Zhen Wang","Yixin Chen","Li Shen","Xueqian Wang","Dacheng Tao"]
authorBoldIndices: [0]
equalContributionIndices: [0,1]
status: "published"
authorship: "co-first"
venue: "ICLR"
venueFull: "International Conference on Learning Representations"
year: 2024
tldr: "Understanding when and where visual RL loses its ability to keep learning."
figure: "/art/plasticity.webp"
areas: ["core-ml","embodied-ai"]
themes: ["plasticity-loss"]
thumbnail:
  src: "/research/iclr-2024-plasticity.webp"
  width: 1200
  height: 967
  alt: "Walker Run learning curves comparing plasticity injection into the actor or critic, with and without prior data augmentation."
themeColor: teal
links:
  bibtex: "/bibtex/iclr-2024-plasticity.bib"
  pdf: "https://openreview.net/pdf?id=0aR1s9YxoL"
  code: "https://github.com/Guozheng-Ma/Adaptive-Replay-Ratio"
featured: false
featuredOrder: 3
---

## Why extra updates can disappoint

An off-policy agent can revisit stored experience many times. When interactions are expensive, increasing this reuse seems an obvious way to learn faster. Yet a visual RL agent can receive more gradient updates and make less progress. The network's ability to respond to new experience is itself changing during training.

We study this ability, **plasticity**, through three questions: what role does the training data play, which module becomes a bottleneck, and when does the damage occur? The resulting picture leads to a concrete scheduling decision: increase replay only after the learner has passed a vulnerable early stage.

## Data changes the diagnosis

The first experiment combines two interventions: data augmentation and resetting parts of the network. Resetting is useful diagnostically because newly initialized parameters can restore a capacity to learn, although the reset also disrupts what has already been learned.

With DrQ-v2, resets substantially help when augmentation is absent. When augmentation is already present, their additional benefit is limited and can become negative. This interaction suggests that augmentation affects more than visual diversity: in these experiments, it also helps preserve the ability to keep learning.

A practical implication is to examine the training configuration before adding another intervention. A method that helps a learner without augmentation may provide little benefit when the relevant failure has already been reduced.

## Follow the bottleneck to the critic

An agent learning from images contains several possible failure points. The encoder extracts features, the actor chooses actions, and the critic estimates their value. Improving visual representations alone will not solve the problem if the value learner can no longer adapt.

We compare module activity, use pretrained frozen encoders, and test plasticity injection into the actor or critic. The Walker Run figure above shows an intervention after a million steps: injecting plasticity into the critic restores useful learning in a setting previously trained without augmentation, whereas the actor intervention does not provide the same recovery.

These experiments identify the critic as the principal bottleneck in the studied configurations. They support interventions targeted at the value learner rather than assuming every module needs the same treatment.

## Timing changes the intervention

We then turn augmentation on or off at different points. Introducing it after severe early damage does not reliably recover training. Conversely, once early recovery has occurred, removing augmentation need not harm the studied single-task runs.

The timing matters because the learner's current condition reflects its training history. An intervention that prevents a failure need not reverse that failure later. These results concern the tested interventions and environments; they do not imply that every form of plasticity loss is irreversible or that later adaptation is always easy.

## Adaptive Replay Ratio

Replay ratio counts gradient updates per environment step. Higher ratios reuse collected data more aggressively, but can intensify early plasticity loss. **Adaptive Replay Ratio** uses the critic's fraction of active units, or FAU, to decide when to increase that ratio.

The published DMC configuration starts at 0.5, checks critic FAU every 50 episodes, and switches once to 2 when consecutive measurements stabilize within a small tolerance of 0.001. The signal is a change between checkpoints, rather than an absolute threshold declaring a network healthy. The released implementation uses this two-stage schedule.

Across six challenging DeepMind Control tasks, the adaptive schedule improves sample efficiency relative to the fixed low and high ratios. The paper also evaluates the approach on 17 Atari games. These results show the value of changing data reuse with training stage, while leaving broader architectures and more complex environments open for investigation.

## What to carry forward

When learning stalls, inspect the modules and the training history together. Return curves reveal the symptom; activity measures and targeted interventions help distinguish possible causes. FAU is a useful diagnostic proxy here, not a complete definition of plasticity or a universal switching rule.

This perspective connects to our [augmentation study](/publications/neurips-2023-augmentation/), which asks how to introduce useful data diversity, and [network sparsity work](/publications/icml-2025-sparsity/), which examines how larger networks retain useful learning capacity. The lasting question is shared: can the learner still turn additional data, updates, or parameters into improvement?

## Resources

- [Paper and open-access version record](https://arxiv.org/abs/2310.07418)
- [Adaptive Replay Ratio implementation](https://github.com/Guozheng-Ma/Adaptive-Replay-Ratio)
- [AI TIME talk in Chinese](https://www.bilibili.com/video/BV1RF4m157Uh/)
- [Chinese article](https://mp.weixin.qq.com/s/OqADRb3l2gBsDuxv1H1QeA)
