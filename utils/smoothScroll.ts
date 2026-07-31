export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {}
  // Smooth scroll désactivé pour meilleures performances
  return () => {}
}
