// Shared Framer Motion variant factories — keeps per-section timing tunable
// without duplicating the same hidden/visible shape across every component.
export const stagger = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren, delayChildren } },
})

export const fadeUp = (distance = 22, duration = 0.5) => ({
  hidden: { opacity: 0, y: distance },
  visible: { opacity: 1, y: 0, transition: { duration, ease: 'easeOut' } },
})

export const fadeLeft = (distance = 20, duration = 0.5) => ({
  hidden: { opacity: 0, x: -distance },
  visible: { opacity: 1, x: 0, transition: { duration, ease: 'easeOut' } },
})
