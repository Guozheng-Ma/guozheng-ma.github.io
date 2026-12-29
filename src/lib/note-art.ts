export const noteArtIds = [
  'agentic-robot-learning', 'online-experience', 'learning-dynamics',
  'blog-adaptive-replay', 'blog-pad-resize', 'blog-static-sparsity',
] as const;
export type NoteArtId = typeof noteArtIds[number];

interface NoteArt {
  src: string;
  alt: string;
}

const noteArt: Record<NoteArtId, NoteArt> = {
  'agentic-robot-learning': {
    src: '/art/notebook-robot-trials-v1.webp',
    alt: 'A coding agent can use demonstrations and simulation to write a policy. The robot runs it and returns execution traces for the next revision.',
  },
  'online-experience': {
    src: '/art/notebook-deep-rl-v1.webp',
    alt: 'A policy acts in an environment. The learner uses observations of states, actions, rewards and next states to update the policy.',
  },
  'learning-dynamics': {
    src: '/art/notebook-dynamics-v1.webp',
    alt: 'Dense and sparse networks illustrate capacity. Opposing gradients illustrate interference. A plateau and narrow valley illustrate optimization bottlenecks.',
  },
  'blog-adaptive-replay': {
    src: '/art/blog-adaptive-replay-v1.webp',
    alt: 'A little robot watches a gauge while adjusting the replay dial on a film projector.',
  },
  'blog-pad-resize': {
    src: '/art/blog-pad-resize-v1.webp',
    alt: 'A robot compares two pictures of the same cube and cylinder at different scales and positions.',
  },
  'blog-static-sparsity': {
    src: '/art/blog-static-sparsity-v1.webp',
    alt: 'A robot uses scissors to cut a single connection between two nodes in a neural network.',
  },
};

const colorArt: Record<string, NoteArt> = {
  purple: { src: '/art/sparsity.webp', alt: 'Purple ink illustration of a sparse network opening into a larger space' },
  teal: { src: '/art/plasticity.webp', alt: 'Teal ink illustration of branching paths that grow and reconnect' },
  coral: { src: '/art/generalization.webp', alt: 'Coral ink illustration of geometric forms seen through different windows' },
  blue: { src: '/art/agentic-policy.webp', alt: 'Blue ink illustration of exploratory paths refining into connected, reusable structures' },
};

export function resolveNoteArt(cover: { color?: string; art?: NoteArtId }): NoteArt {
  if (cover.art) return noteArt[cover.art];
  return colorArt[cover.color ?? 'purple'] ?? colorArt.purple;
}
