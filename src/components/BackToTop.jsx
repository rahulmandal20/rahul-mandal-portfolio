import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useRef, useState } from 'react'

const visibilityThreshold = 480

function BackToTop() {
  const { scrollY } = useScroll()
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const visibleRef = useRef(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldBeVisible = latest > visibilityThreshold

    if (visibleRef.current !== shouldBeVisible) {
      visibleRef.current = shouldBeVisible
      setVisible(shouldBeVisible)
    }
  })

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={scrollToTop}
          initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
          whileHover={reducedMotion ? undefined : { y: -3, scale: 1.04 }}
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          <ArrowUp size={18} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTop
