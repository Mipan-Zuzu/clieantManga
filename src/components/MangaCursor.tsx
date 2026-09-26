import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring, motion } from 'framer-motion'

export function MangaCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 280, damping: 24 })
  const sy = useSpring(y, { stiffness: 280, damping: 24 })
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const enter = () => document.body.classList.add('cursor-active')
    const leave = () => document.body.classList.remove('cursor-active')
    const refresh = () => {
      document.querySelectorAll<HTMLElement>('a,button,[data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', enter)
        el.addEventListener('mouseleave', leave)
      })
    }
    window.addEventListener('mousemove', move)
    refresh()
    return () => {
      window.removeEventListener('mousemove', move)
      document.querySelectorAll<HTMLElement>('a,button,[data-cursor]').forEach((el) => {
        el.removeEventListener('mouseenter', enter)
        el.removeEventListener('mouseleave', leave)
      })
    }
  }, [x, y])

  return (
    <motion.div className="manga-cursor" style={{ x: sx, y: sy }}>
      <span className="cursor-dot" />
      <span ref={label} className="cursor-label">VIEW ↗</span>
    </motion.div>
  )
}
