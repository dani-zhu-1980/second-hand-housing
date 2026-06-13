import { useState, useEffect } from 'react'

export default function useScrollTop(threshold = 200) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  // Reset scroll on mount
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return scrolled
}
