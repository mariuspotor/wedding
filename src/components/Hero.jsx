import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { staggerContainer, fadeUp } from './useScrollAnimation'

// Animation timing constants — keep in sync with card slide (delay 0.4s + duration 1s)
const CARD_CONTENT_DELAY_MS = 1000   // after opening: when card content fades in
const ZOOM_TRIGGER_DELAY_MS = 600    // after content appears: when card zooms to center
const SCROLL_UNLOCK_DELAY_MS = CARD_CONTENT_DELAY_MS + ZOOM_TRIGGER_DELAY_MS + 800

const css = `
  .hero {
    position: relative;
    height: 100vh;
    height: 100dvh;
    min-height: 580px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: linear-gradient(160deg, var(--ivory) 0%, var(--champagne-light) 50%, var(--ivory) 100%);
    padding: var(--safe-top) var(--safe-right) var(--safe-bottom) var(--safe-left);
  }
  .hero-canvas {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .envelope-scene {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
  .envelope-group {
    position: relative;
    width: 82vw;
    max-width: 480px;
    perspective: 1400px;
  }
  .envelope-group.clickable {
    cursor: pointer;
  }
  .envelope-body {
    position: relative;
    width: 100%;
    aspect-ratio: 8 / 5;
    z-index: 2;
    background: linear-gradient(155deg, #E8DDD3 0%, #DDD2C5 40%, #D8CFC5 100%);
    border: 1px solid rgba(0,0,0,0.06);
    box-shadow:
      0 8px 40px rgba(0,0,0,0.10),
      0 2px 6px rgba(0,0,0,0.04),
      inset 0 1px 0 rgba(255,255,255,0.4);
  }
  .envelope-body::after {
    content: '';
    position: absolute;
    top: 0;
    left: 8%;
    right: 8%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    opacity: 0.25;
  }
  .envelope-inner-shadow {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to bottom, rgba(0,0,0,0.03) 0%, transparent 30%),
      linear-gradient(to top, rgba(0,0,0,0.02) 0%, transparent 20%);
    pointer-events: none;
  }
  .envelope-front {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 3;
    clip-path: polygon(0% 100%, 50% 35%, 100% 100%);
    background: linear-gradient(170deg, #E5DAD0 0%, #DDD2C5 50%, #D5CBBF 100%);
    pointer-events: none;
  }

  .envelope-flap-pivot {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 68%;
    z-index: 4;
    transform-origin: top center;
    will-change: transform;
  }
  .envelope-flap {
    width: 100%;
    height: 100%;
    clip-path: polygon(0 0, 50% 100%, 100% 0);
    background: linear-gradient(175deg, #E2D7CB 0%, #D8CFC5 60%, #D0C5B8 100%);
    backface-visibility: hidden;
    position: relative;
  }
  .envelope-flap-liner {
    position: absolute;
    inset: 0;
    clip-path: polygon(0 0, 50% 100%, 100% 0);
    background:
      repeating-linear-gradient(
        135deg,
        transparent,
        transparent 8px,
        rgba(201,169,110,0.06) 8px,
        rgba(201,169,110,0.06) 9px
      );
    pointer-events: none;
  }

  .wax-seal {
    position: absolute;
    z-index: 5;
    left: 50%;
    top: 55%;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 32%, #D9C285 0%, #C9A96E 35%, #A8894E 100%);
    box-shadow:
      0 3px 12px rgba(0,0,0,0.18),
      0 1px 3px rgba(0,0,0,0.08),
      inset 0 1px 3px rgba(255,255,255,0.3),
      inset 0 -1px 3px rgba(0,0,0,0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-serif);
    font-size: 0.8rem;
    font-weight: 400;
    font-style: italic;
    color: var(--ivory);
    letter-spacing: 2px;
    text-shadow: 0 1px 2px rgba(0,0,0,0.2);
  }
  .wax-seal::before {
    content: '';
    position: absolute;
    inset: 4px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.15);
  }

  .invitation-card {
    position: absolute;
    left: 50%;
    top: 8%;
    width: 82%;
    will-change: transform, opacity;
  }
  .card-inner {
    background: linear-gradient(175deg, #FFFEF9 0%, #FBF7F1 100%);
    border: 1px solid rgba(201, 169, 110, 0.15);
    padding: 20px 18px;
    text-align: center;
    box-shadow:
      0 12px 50px rgba(0,0,0,0.10),
      0 2px 8px rgba(0,0,0,0.04);
  }
  .card-inner::before {
    content: '';
    display: block;
    width: 30px;
    height: 1px;
    background: var(--gold);
    margin: 0 auto 12px;
    opacity: 0.4;
  }
  .card-ornament {
    color: var(--gold);
    margin-bottom: 8px;
    opacity: 0.5;
  }
  .card-prelude {
    font-family: var(--font-sans);
    font-size: 0.45rem;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 12px;
  }

  .card-photo {
    width: clamp(140px, 58%, 220px);
    aspect-ratio: 1 / 1;
    margin: 0 auto 14px;
    border: 1.5px solid rgba(201, 169, 110, 0.45);
    border-radius: 12px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  }
  .card-photo img,
  .card-photo svg {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .card-names {
    font-family: var(--font-serif);
    font-size: clamp(1.5rem, 5vw, 2.4rem);
    font-weight: 300;
    line-height: 1.2;
    color: var(--charcoal);
  }
  .card-ampersand {
    display: inline;
    font-family: var(--font-serif);
    font-size: clamp(0.85rem, 2.5vw, 1.3rem);
    font-weight: 300;
    font-style: italic;
    color: var(--gold);
  }
  .card-date {
    font-family: var(--font-sans);
    font-size: 0.55rem;
    font-weight: 400;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--warm-gray);
    margin-top: 10px;
  }
  .card-cta {
    margin-top: 14px;
    font-family: var(--font-sans);
    font-size: 0.5rem;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--gold);
    background: none;
    border: 1px solid var(--gold);
    padding: 12px 24px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s var(--ease-elegant);
  }
  .card-cta:active {
    background: var(--gold);
    color: var(--ivory);
  }

  /* Zoomed card — direct child of .hero, replaces envelope-scene */
  .zoomed-invitation {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 10;
    width: min(500px, 88vw);
  }
  .zoomed-invitation .card-inner {
    padding: clamp(28px, 6vw, 52px) clamp(24px, 6vw, 44px);
    box-shadow:
      0 28px 80px rgba(0,0,0,0.14),
      0 4px 16px rgba(0,0,0,0.05);
    border-color: rgba(201, 169, 110, 0.22);
  }
  .zoomed-invitation .card-inner::before {
    width: 40px;
    margin-bottom: 16px;
  }
  .zoomed-invitation .card-prelude {
    font-size: clamp(0.62rem, 1.8vw, 0.78rem);
    margin-bottom: 16px;
  }
  .zoomed-invitation .card-photo {
    width: clamp(160px, 58%, 260px);
    margin-bottom: 18px;
  }
  .zoomed-invitation .card-names {
    font-size: clamp(2rem, 6.5vw, 3rem);
  }
  .zoomed-invitation .card-ampersand {
    font-size: clamp(1rem, 3vw, 1.5rem);
    margin: 4px 0;
  }
  .zoomed-invitation .card-date {
    font-size: clamp(0.62rem, 1.8vw, 0.78rem);
    margin-top: 14px;
    letter-spacing: 2.5px;
  }
  .zoomed-invitation .card-cta {
    margin-top: 18px;
    font-size: clamp(0.62rem, 1.8vw, 0.72rem);
    padding: 14px 32px;
    min-height: 48px;
  }

  .open-label {
    margin-top: 24px;
    font-family: var(--font-sans);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--gold);
    background: none;
    border: none;
    cursor: pointer;
    padding: 14px 28px;
    min-height: 48px;
    position: relative;
  }
  .open-label::before,
  .open-label::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 20px;
    height: 1px;
    background: var(--gold);
    opacity: 0.4;
  }
  .open-label::before { right: 100%; }
  .open-label::after { left: 100%; }

  .hero-scroll-hint {
    position: absolute;
    bottom: max(24px, var(--safe-bottom));
    left: 50%;
    transform: translateX(-50%);
    z-index: 11;
  }

  @media (min-width: 481px) {
    .card-inner { padding: 28px 28px; }
    .card-inner::before { margin-bottom: 16px; }
    .card-prelude { font-size: 0.5rem; letter-spacing: 4px; margin-bottom: 14px; }
    .card-photo { margin-bottom: 16px; }
    .card-date { font-size: 0.6rem; letter-spacing: 3px; margin-top: 12px; }
    .card-cta { margin-top: 18px; padding: 12px 28px; font-size: 0.55rem; }
    .card-ornament { margin-bottom: 10px; }
    .wax-seal { width: 64px; height: 64px; font-size: 0.9rem; }
    .open-label { font-size: 0.78rem; letter-spacing: 3px; }
  }

  @media (min-width: 769px) {
    .card-inner { padding: 36px 32px; }
    .card-cta:hover {
      background: var(--gold);
      color: var(--ivory);
    }
    .zoomed-invitation .card-cta:hover {
      background: var(--gold);
      color: var(--ivory);
    }
  }

  @media (max-height: 650px) {
    .hero { min-height: 550px; }
    .card-photo { width: clamp(80px, 30%, 120px); }
    .card-inner { padding: 14px 14px; }
    .card-prelude { margin-bottom: 8px; }
    .card-names { font-size: clamp(1.3rem, 4vw, 2rem); }
    .card-cta { margin-top: 10px; padding: 10px 20px; }
    .zoomed-invitation .card-photo { width: clamp(80px, 30%, 130px); }
    .zoomed-invitation .card-inner { padding: 18px 16px; }
    .zoomed-invitation .card-names { font-size: clamp(1.6rem, 5vw, 2.4rem); }
  }
`

function useParticles(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const createParticles = () => {
      const isMobile = window.innerWidth < 768
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const count = isMobile ? 25 : 50
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 1.8 + 0.4,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.25 + 0.08,
      }))
    }

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 169, 110, ${p.opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }

    resize()
    createParticles()
    draw()
    const onResize = () => { resize(); createParticles() }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [canvasRef])
}

function CouplePhoto() {
  const [hasImage, setHasImage] = useState(true)

  if (!hasImage) {
    return (
      <svg viewBox="0 0 200 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="250" fill="#E5DACE" />
        <text x="100" y="130" textAnchor="middle" fontFamily="'Cormorant Garamond', serif"
          fontSize="10" fontStyle="italic" fill="rgba(168,137,78,0.45)" letterSpacing="1">
          couple.jpg
        </text>
      </svg>
    )
  }

  return (
    <img
      src="/photos/couple.webp"
      alt="Anca & Marius"
      loading="eager"
      onError={() => setHasImage(false)}
    />
  )
}

function CardContent({ animateIn, instant, onCta }) {
  return (
    <motion.div
      className="card-inner"
      variants={staggerContainer}
      initial={instant ? 'visible' : 'hidden'}
      animate={animateIn ? 'visible' : 'hidden'}
    >
      <motion.div className="card-ornament" variants={fadeUp}>
        <svg width="50" height="14" viewBox="0 0 60 16" fill="none" stroke="currentColor" strokeWidth="0.7">
          <path d="M0 8 Q15 0 30 8 Q45 16 60 8" />
          <circle cx="30" cy="8" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      </motion.div>

      <motion.p className="card-prelude" variants={fadeUp}>
        Împreună cu familiile lor
      </motion.p>

      <motion.div className="card-photo" variants={fadeUp}>
        <CouplePhoto />
      </motion.div>

      <motion.h1 className="card-names" variants={fadeUp}>
        Anca <span className="card-ampersand">&amp;</span> Marius
      </motion.h1>

      <motion.p className="card-date" variants={fadeUp}>
        11 Iulie 2026 · Borșa, Maramureș
      </motion.p>

      <motion.button
        className="card-cta"
        variants={fadeUp}
        onClick={onCta}
        whileTap={{ scale: 0.95 }}
      >
        Detalii Eveniment
      </motion.button>
    </motion.div>
  )
}

export default function Hero() {
  const canvasRef = useRef(null)
  const openTimerRef = useRef(null)
  const [isOpening, setIsOpening] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const [slideDistance, setSlideDistance] = useState(-200)
  const [isZoomed, setIsZoomed] = useState(false)

  useParticles(canvasRef)

  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight
      if (vh < 650) setSlideDistance(-160)
      else if (vh < 750) setSlideDistance(-190)
      else setSlideDistance(-220)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Cancel any pending open timer on unmount
  useEffect(() => () => clearTimeout(openTimerRef.current), [])

  const openEnvelope = useCallback(() => {
    if (isOpening) return
    setIsOpening(true)
    openTimerRef.current = setTimeout(() => setShowContent(true), CARD_CONTENT_DELAY_MS)
  }, [isOpening])

  // Lock scroll until envelope is opened; unlock once zoom settles
  useEffect(() => {
    const html = document.documentElement
    if (!isOpening) {
      html.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
      return () => {
        html.style.overflow = ''
        document.body.style.overflow = ''
      }
    }
    const timer = setTimeout(() => {
      html.style.overflow = ''
      document.body.style.overflow = ''
    }, SCROLL_UNLOCK_DELAY_MS)
    return () => clearTimeout(timer)
  }, [isOpening])

  // Trigger zoom shortly after card content has appeared
  useEffect(() => {
    if (showContent) {
      const t = setTimeout(() => setIsZoomed(true), ZOOM_TRIGGER_DELAY_MS)
      return () => clearTimeout(t)
    }
  }, [showContent])

  const scrollToDetails = () => {
    document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <style>{css}</style>
      <section className="hero">
        <canvas ref={canvasRef} className="hero-canvas" />

        {/* Envelope — fades out as the card zooms away */}
        <motion.div
          className="envelope-scene"
          animate={isZoomed ? { opacity: 0, scale: 0.92, pointerEvents: 'none' } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className={`envelope-group ${!isOpening ? 'clickable' : ''}`}
            onClick={!isOpening ? openEnvelope : undefined}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Card inside envelope — only present until zoom, gives layoutId its starting position */}
            {!isZoomed && (
              <motion.div
                layoutId="invitation-card"
                className="invitation-card"
                style={{ x: '-50%', zIndex: isOpening ? 6 : 1 }}
                initial={{ y: 0, opacity: 0 }}
                animate={isOpening
                  ? { y: slideDistance, opacity: 1 }
                  : { y: 0, opacity: 0 }
                }
                transition={{
                  delay: 0.4,
                  duration: 1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <CardContent animateIn={showContent} onCta={scrollToDetails} />
              </motion.div>
            )}

            <div className="envelope-body">
              <div className="envelope-inner-shadow" />
            </div>

            <div className="envelope-front" />

            <motion.div
              className="envelope-flap-pivot"
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.9, ease: [0.6, 0.01, 0.2, 1] }}
            >
              <div className="envelope-flap">
                <div className="envelope-flap-liner" />
              </div>
            </motion.div>

            <AnimatePresence>
              {!isOpening && (
                <motion.div
                  className="wax-seal"
                  style={{ x: '-50%', y: '-50%' }}
                  animate={{ scale: [1, 1.14, 1, 1.08, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                  exit={{ scale: 1.5, opacity: 0, rotate: 12 }}
                >
                  A &amp; M
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.button
            className="open-label"
            onClick={!isOpening ? openEnvelope : undefined}
            initial={{ opacity: 0, y: 10 }}
            animate={isOpening
              ? { opacity: 0, y: -6, pointerEvents: 'none' }
              : { opacity: 1, y: 0, pointerEvents: 'auto' }
            }
            transition={{ delay: isOpening ? 0 : 0.6, duration: 0.5 }}
          >
            Apasă pe plic
          </motion.button>
        </motion.div>

        {/* Zoomed card — springs into center of hero, stays here permanently */}
        {isZoomed && (
          <motion.div
            layoutId="invitation-card"
            className="zoomed-invitation"
            style={{ x: '-50%', y: '-50%' }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 18,
              mass: 1.1,
            }}
          >
            <CardContent animateIn={true} instant={true} onCta={scrollToDetails} />
          </motion.div>
        )}

        {/* Scroll hint appears once card is zoomed */}
        <AnimatePresence>
          {isZoomed && (
            <motion.div
              className="hero-scroll-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg width="18" height="28" viewBox="0 0 20 30" fill="none">
                  <rect x="1" y="1" width="18" height="28" rx="9" stroke="var(--gold)" strokeWidth="1" opacity="0.4" />
                  <motion.circle
                    cx="10" cy="10" r="2" fill="var(--gold)" opacity="0.6"
                    animate={{ cy: [8, 16, 8] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  )
}
