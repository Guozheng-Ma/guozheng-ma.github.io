export const directionArtIds = ['agentic-robot-learning', 'online-experience', 'learning-dynamics'] as const;
export type DirectionArtId = typeof directionArtIds[number];

interface NoteArt {
  src: string;
  alt: string;
}

// The homepage diagrams explain the mechanism. Keep the articles' original covers.
const homeDirectionArt: Record<DirectionArtId, NoteArt> = {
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
};

const directionArt: Record<DirectionArtId, NoteArt> = {
  'agentic-robot-learning': {
    src: '/art/agentic-robot-learning-v4.webp',
    alt: 'Fine blue ink illustration of a robot arm learning through demonstrations, simulation and repeated trials',
  },
  'online-experience': {
    src: '/art/online-experience-v2.webp',
    alt: 'Teal ink illustration of failed construction attempts, recorded feedback, and an improved solution reused in a new task',
  },
  'learning-dynamics': {
    src: '/art/learning-dynamics-v3.webp',
    alt: 'Purple ink illustration of a learning landscape with stalled updates on a plateau and oscillating then progressing updates in a narrow valley',
  },
};

const colorArt: Record<string, NoteArt> = {
  purple: { src: '/art/sparsity.webp', alt: 'Purple ink illustration of a sparse network opening into a larger space' },
  teal: { src: '/art/plasticity.webp', alt: 'Teal ink illustration of branching paths that grow and reconnect' },
  coral: { src: '/art/generalization.webp', alt: 'Coral ink illustration of geometric forms seen through different windows' },
  blue: { src: '/art/agentic-policy.webp', alt: 'Blue ink illustration of exploratory paths refining into connected, reusable structures' },
};

export function resolveNoteArt(cover: { color?: string; art?: DirectionArtId; homepage?: boolean }): NoteArt {
  if (cover.art) return (cover.homepage ? homeDirectionArt : directionArt)[cover.art];
  return colorArt[cover.color ?? 'purple'] ?? colorArt.purple;
}
