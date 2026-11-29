---
title: "Learning Better with Less: Effective Augmentation for Sample-Efficient Visual Reinforcement Learning"
authors: ["Guozheng Ma","Linrui Zhang","Haoyu Wang","Lu Li","Zilin Wang","Zhen Wang","Li Shen","Xueqian Wang","Dacheng Tao"]
authorBoldIndices: [0]
equalContributionIndices: []
status: "published"
authorship: "first"
venue: "NeurIPS"
venueFull: "Neural Information Processing Systems"
year: 2023
tldr: "Balancing visual diversity and training stability with Rand PR and CycAug."
figure: "/art/generalization.webp"
areas: ["core-ml","embodied-ai"]
themes: ["efficiency"]
thumbnail:
  src: "/research/neurips-2023-augmentation.webp"
  width: 1200
  height: 634
  alt: "Random PadResize and Cycling Augmentation diagrams showing spatial transformations and alternating augmentation during training."
themeColor: coral
links:
  bibtex: "/bibtex/neurips-2023-augmentation.bib"
  pdf: "https://proceedings.neurips.cc/paper_files/paper/2023/file/bc26087d3f82e62044fc77752e86737e-Paper-Conference.pdf"
  code: "https://github.com/Guozheng-Ma/CycAug"
featured: false
---

## When more variety stops helping

A visual RL agent may improve dramatically when its observations are shifted by a few pixels. It is tempting to keep adding transformations: more variation should create more useful training examples from the same interactions. In our experiments, that intuition quickly reaches its limits. Stronger transformations and familiar ways of combining augmentations can make learning worse.

The question behind this work is therefore practical: which properties make an augmentation useful for sample-efficient control? We study the transformation itself and the schedule through which it reaches the learner, leading to Random PadResize and Cycling Augmentation.

## Separate hardness from diversity

We distinguish **hardness**, the difficulty a transformation introduces for an existing policy, from three forms of diversity: variation in transformation strength, spatial arrangement, and augmentation type. The experiments vary these attributes while controlling others, rather than treating an augmentation's name as an explanation.

The findings favor ample spatial variation with limited distortion. Increasing hardness can sharply reduce performance. Widening the range of transformation strengths can also hurt, even when average strength stays fixed: the range now includes harder examples. Meanwhile, restricting spatial randomness removes a useful source of variation.

These are observations about the evaluated visual-control setting. They explain why adding more augmentation is an incomplete prescription and give concrete properties to inspect when a training run deteriorates.

## Keep the scene in view

**Random PadResize (Rand PR)** follows directly from this diagnosis. It randomly distributes padding around the image, then resizes the result back to the input resolution. Different padding allocations vary the content's position and scale without cropping away its boundaries.

This is useful when relevant information can appear near an image edge. In the paper's Cartpole Balance comparison, Rand PR introduces less hardness than PadCrop under the tested settings. The method diagram above shows how the transformation changes spatial arrangement while retaining the scene's extent.

Resizing still changes the image, so validity remains task dependent. The design principle is to obtain useful spatial variety while limiting damage to information needed for control.

## Give diversity a schedule

Combining effective transformations raises a second problem. Composing or mixing them can increase hardness; sampling a different type at every update can rapidly change the training distribution. RL already operates with changing behavior and bootstrapped targets, making this extra variation consequential.

**Cycling Augmentation (CycAug)** keeps one augmentation type active for a phase, then switches periodically. Individual updates use a single operation, while training across phases encounters multiple types. The main configuration cycles between PadCrop and Rand PR.

The schedule gives the learner a more consistent transformation distribution within each phase. Experiments comparing Q-value and Q-target variability support this stability rationale. The cycling interval is part of the method's configuration, and adding a component still requires that the component itself be useful.

## Evidence in control and driving

The evaluation integrates the methods into DrQ-v2 and tests twelve challenging DeepMind Control tasks with a budget of 1.5 million frames. Rand PR is competitive with PadCrop overall; CycAug improves the reported aggregate result, with gains varying by task. The curves below show four examples rather than a claim of improvement on every task.

The CARLA study tests four weather conditions at 100,000 and 200,000 interaction steps. At the smaller budget, the mean score across those settings rises from 99.7 with DrQ-v2's PadCrop to 143.3 with CycAug, a 43.7% increase. This comparison concerns sample efficiency in the specified simulator experiments; it does not establish deployment robustness or safety.

<figure class="project-supporting-figure">
  <a href="/research/details/cycaug-learning-curves.webp" target="_blank" rel="noopener" aria-label="Open Cycling Augmentation learning curves at full size">
    <img src="/research/details/cycaug-learning-curves.webp" width="1980" height="569" loading="lazy" decoding="async" alt="Episode-return curves compare PadCrop, Random PadResize and Cycling Augmentation on Finger Turn Hard, Hopper Hop, Quadruped Run and Walker Run." />
  </a>
  <figcaption>Cycling Augmentation improves learning on four representative DeepMind Control tasks compared with PadCrop and Random PadResize. The DrQ-v2 curves are adopted from its original paper. <a href="https://proceedings.neurips.cc/paper_files/paper/2023/file/bc26087d3f82e62044fc77752e86737e-Paper-Conference.pdf">Original paper, Figure 8</a> · <a href="/research/details/cycaug-learning-curves.webp" target="_blank" rel="noopener">Full-size figure ↗</a></figcaption>
</figure>

## A reusable design lesson

Start with an augmentation that preserves the task information, examine spatial variation separately from distortion, and treat the rate of distribution change as a design choice. When a combination fails, test whether the problem comes from its components, their joint hardness, or their switching schedule.

The broader [visual RL augmentation survey](/publications/ijcv-2025-augmentation-survey/) places these choices within different objectives and evaluation protocols. Our later [plasticity study](/publications/iclr-2024-plasticity/) investigates another part of the story: how augmentation and the training schedule affect the critic's ability to keep learning. The shared lesson is to design data transformations around the dynamics of the learner.

## Resources

- [Conference paper and publication record](https://proceedings.neurips.cc/paper_files/paper/2023/hash/bc26087d3f82e62044fc77752e86737e-Abstract-Conference.html)
- [Code, method animation, and DMC/CARLA implementations](https://github.com/Guozheng-Ma/CycAug)
- [Open-access manuscript](https://arxiv.org/abs/2305.16379)
