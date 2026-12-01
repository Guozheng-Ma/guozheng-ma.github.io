/** Editorial introductions to the six selected papers. Scholarly metadata lives in the collection. */
interface PublicationGuide {
  name: string;
  /** Compact navigation labels keyed by the unchanged article heading. */
  outlineLabels: Record<string, string>;
  takeaways: { title: string; text: string }[];
  figureCaption: string;
  codeLabel?: string;
  talk?: { label: string; href: string };
}

export const publicationGuides: Record<string, PublicationGuide> = {
  'neurips-2026-offline-priors': {
    name: 'Online RL with offline priors',
    outlineLabels: {
      'When should prior knowledge change?': 'Prior knowledge',
      'Three roles for offline priors': 'Three roles',
      'Knowledge with uncertain boundaries': 'Boundaries',
      'The same choice can reverse': 'Reversals',
      'Turn interaction into diagnostic evidence': 'Diagnostics',
      'What to take forward': 'Takeaways',
      'Resources': 'Resources',
    },
    takeaways: [
      { title: 'Start with knowledge', text: 'Policies, data and models bring useful knowledge into the online learning loop.' },
      { title: 'Check the match', text: 'The value of a prior depends on the conditions in which the agent is deployed.' },
      { title: 'Adapt the reliance', text: 'The paper calls for diagnostics that inform when to preserve or revise prior knowledge.' },
    ],
    figureCaption: 'The interaction loop stays online. Offline priors provide knowledge about the agent and the environment, changing what the learner can use—and what it must reassess during deployment.',
  },
  'icml-2026-residual': {
    name: 'DAWN',
    outlineLabels: {
      'A capable policy needs feedback': 'The challenge',
      'Anchor value before refining behavior': 'Anchor value',
      'Make small corrections visible': 'Corrections',
      'Two changes, one method': 'DAWN',
      'Evidence and its scope': 'Evidence',
      'What to take forward': 'Takeaways',
      'Resources': 'Resources',
    },
    takeaways: [
      { title: 'A capable policy, a new critic', text: 'The critic begins without a reliable value estimate around the frozen base policy.' },
      { title: 'Small corrections matter', text: 'The critic must distinguish the effects of residual actions at a much smaller scale.' },
      { title: 'Two targeted changes', text: 'Base-policy data and critic normalization address the two bottlenecks.' },
    ],
    figureCaption: 'Aggregate success rates with Diffusion Policy on three ManiSkill and three Adroit tasks. The paper reports approximately 5× faster convergence in these comparisons; the horizontal axis is normalized training progress.',
  },
  'icml-2025-sparsity': {
    name: 'Sparse networks for deep RL',
    outlineLabels: {
      'When more capacity stops helping': 'Capacity',
      'Change connectivity, keep it fixed': 'Connectivity',
      'What the scaling curves reveal': 'Scaling',
      'Keeping capacity available during learning': 'Plasticity',
      'Beyond state-based control': 'Other settings',
      'What to take from this work': 'Takeaways',
      'Resources': 'Resources',
    },
    takeaways: [
      { title: 'Prune before learning', text: 'Randomly remove a fixed fraction of connections once, before RL training begins.' },
      { title: 'Keep the network adaptable', text: 'Study how sparsity affects plasticity, expressivity and gradient interference.' },
      { title: 'Make capacity useful', text: 'Sparse networks improve the scaling behavior of the dense architectures studied.' },
    ],
    figureCaption: 'Width scaling on hard DeepMind Control tasks with SAC and DDPG. The original curves compare dense and sparse networks, with episode return on the vertical axis and width scale on the horizontal axis; error bars show the reported uncertainty.',
    talk: { label: 'Oral talk', href: 'https://slideslive.com/39043986/network-sparsity-unlocks-the-scaling-potential-of-deep-reinforcement-learning' },
  },
  'ijcv-2025-augmentation-survey': {
    name: 'Data augmentation in visual RL',
    outlineLabels: {
      'A familiar scene, a different decision': 'The challenge',
      'Two reasons to augment': 'Motivation',
      'A map of design choices': 'Design choices',
      'Where the augmented view enters': 'Learning',
      'Read results by their protocol': 'Evaluation',
      'What remains useful': 'Takeaways',
      'Resources': 'Resources',
    },
    codeLabel: 'Paper collection',
    takeaways: [
      { title: 'What to augment', text: 'Organize transformations of observations, transitions and trajectories.' },
      { title: 'How to use it', text: 'Connect augmented data to policy learning, regularization and representation learning.' },
      { title: 'What to evaluate', text: 'Distinguish sample efficiency from generalization to unseen conditions.' },
    ],
    figureCaption: 'The survey’s organizing framework connects the motivation for augmentation, the design of augmented data, and the ways that data enters the learning algorithm.',
  },
  'iclr-2024-plasticity': {
    name: 'Revisiting plasticity · Adaptive RR',
    outlineLabels: {
      'Why extra updates can disappoint': 'Extra updates',
      'Data changes the diagnosis': 'Data',
      'Follow the bottleneck to the critic': 'The critic',
      'Timing changes the intervention': 'Timing',
      'Adaptive Replay Ratio': 'Adaptive RR',
      'What to carry forward': 'Takeaways',
      'Resources': 'Resources',
    },
    takeaways: [
      { title: 'Data', text: 'Augmentation helps preserve the ability to learn from new experience.' },
      { title: 'Modules', text: 'The experiments identify the critic as a central plasticity bottleneck.' },
      { title: 'Training stages', text: 'Early vulnerability motivates adapting replay frequency as learning progresses.' },
    ],
    figureCaption: 'Walker Run interventions separate actor and critic plasticity, with and without prior augmentation. The comparison helps locate the learning bottleneck rather than treating the network as one undifferentiated module.',
    talk: { label: 'Talk · 中文', href: 'https://www.bilibili.com/video/BV1RF4m157Uh/' },
  },
  'neurips-2023-augmentation': {
    name: 'Rand PR & CycAug',
    outlineLabels: {
      'When more variety stops helping': 'The challenge',
      'Separate hardness from diversity': 'Diversity',
      'Keep the scene in view': 'Rand PR',
      'Give diversity a schedule': 'CycAug',
      'Evidence in control and driving': 'Evidence',
      'A reusable design lesson': 'Takeaways',
      'Resources': 'Resources',
    },
    takeaways: [
      { title: 'Spatial diversity', text: 'Vary where and at what scale visual information appears.' },
      { title: 'Limited distortion', text: 'Preserve useful observation content while introducing that variation.' },
      { title: 'Stable periods of learning', text: 'Cycle augmentation types over time to balance diversity with training consistency.' },
    ],
    figureCaption: 'Random PadResize changes scale and position while retaining observation content. Cycling Augmentation applies different transformation types in successive training periods. These are the original method diagrams.',
  },
};
