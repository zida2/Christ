export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {}

  let scrollPosition = 0
  let targetScrollPosition = 0
  let animationFrameId: number

  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor
  }

  const updateScroll = () => {
    scrollPosition = lerp(scrollPosition, targetScrollPosition, 0.1)
    
    if (Math.abs(targetScrollPosition - scrollPosition) > 0.5) {
      window.scrollTo(0, scrollPosition)
      animationFrameId = requestAnimationFrame(updateScroll)
    } else {
      window.scrollTo(0, targetScrollPosition)
    }
  }

  const handleScroll = () => {
    targetScrollPosition = window.scrollY
    if (!animationFrameId) {
      animationFrameId = requestAnimationFrame(updateScroll)
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true })

  return () => {
    window.removeEventListener('scroll', handleScroll)
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId)
    }
  }
}
