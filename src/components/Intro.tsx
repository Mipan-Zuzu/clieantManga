import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Intro({ onDone }: { onDone: () => void }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDone(true)
      window.setTimeout(onDone, 500)
    }, 2650)
    return () => window.clearTimeout(timeout)
  }, [onDone])

  return (
    <motion.div className="intro" initial={{ opacity: 1 }} animate={{ opacity: done ? 0 : 1 }} transition={{ duration: 0.45 }} aria-hidden="true">
      <div className="intro-paper" />
      <motion.div className="intro-ink-dot" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15, duration: 0.2 }} />
      <motion.div className="intro-stroke" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.25, duration: 0.35, ease: 'easeOut' }} />
      <motion.div className="intro-lines" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 0.8, scale: 1.2 }} transition={{ delay: 0.4, duration: 0.65 }} />
      <motion.div className="intro-stamp" initial={{ scale: 0.2, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: -7, opacity: 1 }} transition={{ delay: 0.8, type: 'spring', stiffness: 280, damping: 14 }}>
        VOL. 01
      </motion.div>
      <div className="intro-side">続く</div>
      <motion.div className="intro-title" initial={{ y: 70, clipPath: 'inset(100% 0 0 0)', opacity: 0 }} animate={{ y: 0, clipPath: 'inset(0% 0 0 0)', opacity: 1 }} transition={{ delay: 1.15, duration: 0.55, ease: 'easeOut' }}>
        JHON DOE
      </motion.div>
      <motion.div className="intro-sfx" initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: -6 }} transition={{ delay: 1.65, type: 'spring' }}>ドン</motion.div>
      <motion.div className="intro-bottom" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2.0, duration: 0.35 }}>
        FULLSTACK DEVELOPER <span>/</span> MANGA × CODE
      </motion.div>
    </motion.div>
  )
}
