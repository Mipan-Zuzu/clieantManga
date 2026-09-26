import { useEffect, useState } from 'react'

type Chapter = { number: string; title: string }

export function ChapterIndicator() {
  const [chapter, setChapter] = useState<Chapter>({ number: '01', title: 'THE ARRIVAL' })

  useEffect(() => {
    const update = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
      let active = nodes[0]
      let best = Number.POSITIVE_INFINITY

      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect()
        const distance = Math.abs(rect.top - window.innerHeight * 0.34)
        if (rect.top <= window.innerHeight * 0.58 && distance < best) {
          best = distance
          active = node
        }
      })

      if (!active) return
      const index = Math.max(0, nodes.indexOf(active))
      setChapter({
        number: String(index + 1).padStart(2, '0'),
        title: active.dataset.chapterTitle || 'CHAPTER',
      })
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="chapter-indicator" aria-label={`Chapter ${chapter.number}`}>
      <span className="chapter-label">CHAPTER</span>
      <strong key={chapter.number} className="chapter-number">{chapter.number}</strong>
      <span className="chapter-title">{chapter.title}</span>
    </div>
  )
}
