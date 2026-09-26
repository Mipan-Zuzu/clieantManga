import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function createSmoothScroll() {
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.075,
    smoothWheel: true,
    syncTouch: false,
  })

  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(500, 33)

  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('resize', refresh)
  lenis.on('scroll', () => ScrollTrigger.update())

  return () => {
    window.removeEventListener('resize', refresh)
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}

export function mountScrollAnimations(root: HTMLElement) {
  const ctx = gsap.context(() => {
    const revealEase = 'power3.out'
    gsap.utils.toArray<HTMLElement>('.manga-panel').forEach((panel, i) => {
      const direction = i % 2 === 0 ? -1 : 1
      gsap.fromTo(panel,
        { y: direction * 42, opacity: 0, scale: 0.9, rotate: direction * -2.5 },
        {
          y: direction * -24,
          opacity: 1,
          scale: 1,
          rotate: direction * 1.2,
          ease: 'none',
          scrollTrigger: {
            trigger: panel.closest('section') || panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      )
    })

    const hero = document.querySelector<HTMLElement>('[data-hero]')
    if (hero) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=1900',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl
        .to('[data-hero-glow]', {
          scale: 1.35,
          opacity: 0.13,
          ease: 'none',
          duration: 0.18,
        }, 0)
        .to('[data-speed-lines]', {
          rotate: 10,
          scale: 1.1,
          opacity: 0.46,
          ease: 'none',
          duration: 0.32,
        }, 0)
        .to('[data-hero-title]', {
          yPercent: -12,
          scale: 0.88,
          ease: 'none',
          duration: 0.42,
        }, 0.04)
        .to('[data-hero-role]', {
          yPercent: -25,
          opacity: 0.35,
          ease: 'none',
          duration: 0.42,
        }, 0.04)
        .to('[data-character]', {
          xPercent: 5,
          yPercent: -4,
          rotate: -1.2,
          scale: 1.025,
          ease: 'none',
          duration: 0.55,
        }, 0)
        .to('[data-hero-img-1]', {
          opacity: 0,
          ease: 'power1.inOut',
          duration: 0.16,
        }, 0.43)
        .to('[data-hero-img-2]', {
          opacity: 1,
          ease: 'power1.inOut',
          duration: 0.16,
        }, 0.43)
        .to('.hero-bubble', {
          y: -18,
          opacity: 0,
          ease: 'power2.in',
          duration: 0.14,
        }, 0.62)
        .to('.comic-cta', {
          y: 18,
          opacity: 0,
          ease: 'power2.in',
          duration: 0.14,
        }, 0.62)
        .to('[data-hero-meta]', {
          yPercent: -70,
          opacity: 0,
          ease: 'none',
          duration: 0.22,
        }, 0.56)
        .to('[data-hero-img-2]', {
          scale: 1.06,
          xPercent: 2,
          ease: 'none',
          duration: 0.28,
        }, 0.65)
        .to('[data-hero-title]', {
          yPercent: -24,
          opacity: 0.18,
          ease: 'none',
          duration: 0.25,
        }, 0.7)
        .to('[data-hero-glow]', {
          opacity: 0,
          ease: 'none',
          duration: 0.2,
        }, 0.82)
    }

    gsap.utils.toArray<HTMLElement>('[data-reveal-section]').forEach((section) => {
      gsap.fromTo(section.querySelectorAll('[data-reveal]'),
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: revealEase,
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        },
      )
    })

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const amount = Number(el.dataset.parallax || 18)
      gsap.fromTo(el,
        { y: -amount },
        {
          y: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      )
    })

    const profileSection = document.querySelector<HTMLElement>('#profile')
    const profileCard = document.querySelector<HTMLElement>('.character-card')
    if (profileCard) {
      gsap.fromTo(profileCard,
        { y: 90, opacity: 0, rotate: -1.5 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: profileSection || profileCard,
            start: 'top 88%',
            end: 'top 48%',
            scrub: 0.7,
          },
        },
      )
      gsap.to(profileCard, {
        y: -34,
        rotate: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: profileCard,
          start: 'top 65%',
          end: 'bottom top',
          scrub: 0.9,
        },
      })
    }

    const portrait = document.querySelector<HTMLElement>('.profile-portrait')
    if (portrait) {
      gsap.to(portrait, {
        y: -22,
        scale: 1.025,
        ease: 'none',
        scrollTrigger: {
          trigger: profileCard || portrait,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
    }

    gsap.utils.toArray<HTMLElement>('[data-journey-panel]').forEach((panel, index) => {
      gsap.fromTo(panel,
        { y: 70, opacity: 0, rotate: index % 2 === 0 ? -1.2 : 1.2 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top 92%',
            end: 'top 48%',
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        },
      )

      const num = panel.querySelector<HTMLElement>('.journey-num')
      if (num) gsap.fromTo(num,
        { y: 18 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      )

      const copy = panel.querySelector<HTMLElement>('.journey-copy-panel')
      if (copy) gsap.fromTo(copy,
        { x: 24 },
        {
          x: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top 92%',
            end: 'top 48%',
            scrub: 0.75,
          },
        },
      )

      const stamp = panel.querySelector<HTMLElement>('.journey-stamp')
      if (stamp) gsap.fromTo(stamp,
        { y: -10, rotate: -12 },
        {
          y: 22,
          rotate: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      )
    })

    const skillPanels = gsap.utils.toArray<HTMLElement>('.skill-panel')
    skillPanels.forEach((panel, i) => {
      gsap.fromTo(panel,
        { y: 45, opacity: 0, rotate: i % 2 ? 1 : -1 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.65,
          ease: revealEase,
          scrollTrigger: { trigger: panel, start: 'top 86%', once: true },
        },
      )

      gsap.to(panel, {
        y: -20,
        ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 0.9 },
      })
    })

    gsap.utils.toArray<HTMLElement>('[data-tech-card]').forEach((card, i) => {
      gsap.fromTo(card,
        { y: 50, opacity: 0, rotate: i % 2 ? 1.2 : -1.2 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.65,
          ease: revealEase,
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        },
      )
      gsap.to(card, {
        y: -18,
        ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 0.9 },
      })
    })

    gsap.utils.toArray<HTMLElement>('[data-experience-panel]').forEach((panel) => {
      gsap.fromTo(panel,
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: revealEase,
          scrollTrigger: { trigger: panel, start: 'top 86%', once: true },
        },
      )

      const frame = panel.querySelector<HTMLElement>('.experience-frame')
      if (frame) gsap.to(frame, {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      })

      const lines = panel.querySelector<HTMLElement>('.experience-lines')
      if (lines) gsap.to(lines, {
        y: 28,
        ease: 'none',
        scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    })

    gsap.utils.toArray<HTMLElement>('[data-project-panel]').forEach((panel) => {
      const image = panel.querySelector<HTMLElement>('.project-art-image')
      const info = panel.querySelector<HTMLElement>('.project-info')

      gsap.fromTo(panel,
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: revealEase,
          scrollTrigger: { trigger: panel, start: 'top 86%', once: true },
        },
      )

      if (image) {
        gsap.fromTo(image,
          { scale: 1.08, y: 18 },
          {
            scale: 1,
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        )
      }

      if (info) {
        gsap.fromTo(info.querySelectorAll(':scope > *'),
          { x: 18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.045,
            ease: revealEase,
            scrollTrigger: {
              trigger: info,
              start: 'top 82%',
              once: true,
            },
          },
        )
      }
    })
    const speedLines = document.querySelector<HTMLElement>('[data-speed-lines]')
    if (speedLines) {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 1800, 1)
          gsap.to(speedLines, {
            opacity: 0.3 + velocity * 0.28,
            duration: 0.12,
            overwrite: true,
          })
        },
      })
    }

    const progress = document.querySelector<HTMLElement>('[data-progress]')
    if (progress) {
      gsap.set(progress, { transformOrigin: 'top center', scaleY: 0 })
      gsap.to(progress, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      })
    }
  }, root)

  let refreshTimer = 0
  const scheduleRefresh = () => {
    window.clearTimeout(refreshTimer)
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 100)
  }

  const images = Array.from(root.querySelectorAll('img'))
  const fontsReady = document.fonts?.ready ?? Promise.resolve()
  const imagesReady = images.map((img) =>
    img.decode ? img.decode().catch(() => undefined) : Promise.resolve(),
  )

  Promise.all([fontsReady, ...imagesReady]).then(scheduleRefresh)
  document.fonts?.addEventListener?.('loadingdone', scheduleRefresh)

  return () => {
    window.clearTimeout(refreshTimer)
    document.fonts?.removeEventListener?.('loadingdone', scheduleRefresh)
    ctx.revert()
  }
}
