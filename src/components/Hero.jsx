import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SCROLL_UNLOCK_DELAY_MS = 1600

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

  .paper-scene {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  /* Paper group — no background: only middle section visible when closed */
  .paper-group {
    position: relative;
    width: 82vw;
    max-width: 480px;
    aspect-ratio: 1 / 1.26;
    perspective: 1400px;
    overflow: visible;
  }
  .paper-group.clickable {
    cursor: pointer;
  }

  .paper-flap-top-pivot {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(100% / 3);
    transform-origin: bottom center;
    transform-style: preserve-3d;
    z-index: 4;
    will-change: transform, opacity;
    filter: drop-shadow(0 0px 10px rgba(0,0,0,0.1));
  }
  .paper-flap-bottom-pivot {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: calc(100% / 3);
    transform-origin: top center;
    transform-style: preserve-3d;
    z-index: 4;
    will-change: transform, opacity;
  }

  .paper-flap-face {
    position: absolute;
    inset: 0;
    background: linear-gradient(175deg, #FDFCF9 0%, #F5F3EE 50%, #F0EDE8 100%);
    border: 1px solid rgba(0,0,0,0.04);
    box-shadow: inset 0 -2px 8px rgba(0,0,0,0.04);
  }

  /* Middle section: always visible */
  .paper-middle {
    position: absolute;
    top: calc(100% / 3);
    left: 0;
    width: 100%;
    height: calc(100% / 3);
    background: linear-gradient(175deg, #FDFCF9 0%, #F5F3EE 60%, #F0EDE8 100%);
    border: 1px solid rgba(0,0,0,0.04);
    overflow: visible;
    z-index: 2;
    box-shadow:
      0 8px 40px rgba(0,0,0,0.10),
      0 2px 6px rgba(0,0,0,0.04);
  }
  /* Triangular clip on top flap face only */
  .paper-flap-top-pivot .paper-flap-face {
    clip-path: polygon(0% 100%, 0% 30%, 20% 0%, 100% 60%, 100% 100%);
  }

  .paper-texture {
    position: absolute;
    inset: 0;
    background:
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0,0,0,0.007) 2px,
        rgba(0,0,0,0.007) 3px
      );
    pointer-events: none;
    z-index: 1;
  }

  .wax-seal {
    position: absolute;
    z-index: 5;
    left: 30%;
    top: 60%;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 32%, #FDFCF9 0%, #F0EDE8 50%, #E8E4DF 100%);
    box-shadow:
      0 3px 12px rgba(0,0,0,0.14),
      0 1px 3px rgba(0,0,0,0.06),
      inset 0 1px 4px rgba(255,255,255,0.5),
      inset 0 -2px 4px rgba(0,0,0,0.08);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .wax-seal::before {
    content: '';
    position: absolute;
    inset: 4px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.2);
  }

  .card-ornament {
    color: var(--gold);
    margin-bottom: 8px;
    opacity: 0.5;
  }
  .card-names {
    font-family: 'Alex Brush', 'Great Vibes', var(--font-serif);
    font-size: clamp(2.2rem, 8vw, 3.4rem);
    font-weight: 400;
    line-height: 1.1;
    color: var(--charcoal);
    letter-spacing: 1px;
  }
  .card-ampersand {
    display: inline;
    font-family: 'Alex Brush', 'Great Vibes', var(--font-serif);
    font-size: clamp(1.4rem, 4vw, 2rem);
    font-weight: 400;
    color: var(--charcoal);
  }
  .card-middle-date {
    font-family: var(--font-sans);
    font-size: clamp(0.6rem, 1.8vw, 0.75rem);
    font-weight: 300;
    letter-spacing: 4px;
    color: var(--warm-gray);
    margin-top: 10px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .card-middle-date span {
    font-size: clamp(1.4rem, 5vw, 2rem);
    font-weight: 400;
    color: var(--charcoal);
    font-family: var(--font-serif);
    font-style: italic;
  }
  .card-middle-date .sep {
    width: 1px;
    height: 14px;
    background: var(--charcoal);
    display: inline-block;
  }
  .card-date {
    font-family: var(--font-sans);
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--warm-gray);
    margin-top: 8px;
  }
  .card-cta {
    margin-top: 12px;
    font-family: var(--font-sans);
    font-size: 0.68rem;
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

  .open-label {
    margin-top: 20px;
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
    .wax-seal { width: 54px; height: 54px; }
    .open-label { font-size: 0.78rem; letter-spacing: 3px; }

  }

  @media (min-width: 769px) {
    .card-cta:hover {
      background: var(--gold);
      color: var(--ivory);
    }
  }

  @media (max-height: 650px) {
    .hero { min-height: 550px; }

    .invitation-card .card-inner { padding: 10px 10px; }
    .card-prelude { margin-bottom: 6px; }
    .card-names { font-size: clamp(1.2rem, 4vw, 1.8rem); }
    .card-cta { margin-top: 8px; padding: 8px 16px; }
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

function WaxSealSVG() {
  return (
    <img
      src="/monogram.webp"
      alt="A & M"
      style={{ width: '90%', height: '90%', objectFit: 'contain', filter: 'brightness(0) opacity(0.65)', mixBlendMode: 'multiply' }}
    />
  )
}


export default function Hero() {
  const canvasRef = useRef(null)
  const [isOpening, setIsOpening] = useState(false)
  const [topUnfolded, setTopUnfolded] = useState(false)

  useParticles(canvasRef)

  useEffect(() => {
    if (isOpening) return
    const handler = () => setIsOpening(true)
    window.addEventListener('click', handler, { once: true })
    return () => window.removeEventListener('click', handler)
  }, [isOpening])

  const openEnvelope = useCallback(() => {
    if (isOpening) return
    setIsOpening(true)
  }, [isOpening])

  // Lock scroll until paper is opened; unlock once content settles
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

  const scrollToDetails = () => {
    document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <style>{css}</style>
      <section className="hero">
        <canvas ref={canvasRef} className="hero-canvas" />

        <div className="paper-scene">
          {/* Paper group: full aspect ratio container, but only middle section is visible when closed */}
          <motion.div
            className={`paper-group ${!isOpening ? 'clickable' : ''}`}
            onClick={!isOpening ? openEnvelope : undefined}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Top flap: hidden when folded, reveals upward when opening */}
            <motion.div
              className="paper-flap-top-pivot papaer-torn"
              initial={{ rotateX: -90, opacity: 0 }}
              animate={isOpening
                ? { rotateX: 0, opacity: 1 }
                : { rotateX: -90, opacity: 0 }
              }
              transition={{ duration: 0.7, ease: [0.6, 0.01, 0.2, 1] }}
              onAnimationComplete={() => {
                if (isOpening && !topUnfolded) setTopUnfolded(true)
              }}
            >
              <div className="paper-flap-face">
                <div className="paper-texture" />
                <div style={{ position: 'absolute', left: '50%', top: '62%', transform: 'translate(-50%, -50%)', display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
                  <img
                    src="/monogram.webp"
                    alt="A & M monogram"
                    style={{ width: 'clamp(70px, 38%, 130px)', opacity: 0.82, mixBlendMode: 'multiply', filter: 'grayscale(1)' }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Middle section: photo + names */}
            <div className="paper-middle">
              <div className="paper-texture" />
              <motion.div
                style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8px 12px' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: topUnfolded ? 1 : 0 }}
                transition={{ duration: 0.2, ease: 'easeIn' }}
              >
                <h1 className="card-names">
                  Anca <span className="card-ampersand">&amp;</span> Marius
                </h1>
                <div className="card-middle-date">
                  <span>11</span>
                  <i className="sep" />
                  <span>07</span>
                  <i className="sep" />
                  <span>26</span>
                </div>
              </motion.div>
            </div>

            {/* Bottom flap: date + CTA */}
            <motion.div
              className="paper-flap-bottom-pivot"
              initial={{ rotateX: 90, opacity: 0 }}
              animate={topUnfolded
                ? { rotateX: 0, opacity: 1 }
                : { rotateX: 90, opacity: 0 }
              }
              transition={{ duration: 0.7, ease: [0.6, 0.01, 0.2, 1], delay: 0.1 }}

            >
              <div className="paper-flap-face">
                <div className="paper-texture" />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '12px' }}>
                  <p className="card-date">Borșa, Maramureș</p>
                  <button className="card-cta" onClick={scrollToDetails} onTouchEnd={scrollToDetails}>
                    Detalii Eveniment
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Inverted V-shape hint — mirrors the triangle in the visible middle section */}
            <AnimatePresence>
              {!isOpening && (
                <motion.svg
                  style={{
                    position: 'absolute',
                    top: 'calc(100% / 3)',
                    left: 0,
                    width: '100%',
                    height: 'calc(100% / 3)',
                    pointerEvents: 'none',
                    zIndex: 3,
                    overflow: 'visible',
                  }}
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  exit={{ opacity: 0, transition: { duration: 0.3 } }}
                >
                  <line x1="0" y1="60" x2="30" y2="80"
                    stroke="rgba(201,169,110,0.20)" strokeWidth="1"
                    vectorEffect="non-scaling-stroke" />
                  <line x1="100" y1="40" x2="30" y2="80"
                    stroke="rgba(201,169,110,0.20)" strokeWidth="1"
                    vectorEffect="non-scaling-stroke" />
                </motion.svg>
              )}
            </AnimatePresence>

            {/* Wax seal: centered on middle section (top: 50% = center of full paper = center of middle section) */}
            <AnimatePresence>
              {!isOpening && (
                <motion.div
                  className="wax-seal"
                  style={{ x: '-50%', y: '-50%' }}
                  animate={{ scale: [1, 1.14, 1, 1.08, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                  exit={{ scale: 1.5, opacity: 0, rotate: 12, transition: { duration: 0.3, ease: 'easeOut' } }}
                >
                  <WaxSealSVG />
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>

          <AnimatePresence>
            {isOpening && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  top: '-20%',
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  fontSize: 'clamp(1.3rem, 4.5vw, 1.9rem)',
                  color: 'var(--warm-gray)',
                  letterSpacing: '0.5px',
                  lineHeight: 1.5,
                  padding: '0 24px',
                  pointerEvents: 'none',
                }}
              >
                Avem plăcerea de a vă invita la celebrarea căsătoriei noastre
              </motion.p>
            )}
          </AnimatePresence>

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
            Apasă pentru a deschide
          </motion.button>
        </div>

        {/* Scroll hint appears once bottom flap is open */}
        <AnimatePresence>
          {topUnfolded && (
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
