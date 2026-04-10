import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from './useScrollAnimation'

const WEDDING_DATE = new Date('2026-07-11T15:00:00')

const css = `
  .countdown-section {
    position: relative;
    padding: 72px 20px;
    overflow: hidden;
  }
  .countdown-bg {
    position: absolute;
    inset: 0;
    background-image: url('/photos/1.webp');
    background-size: cover;
    background-position: center top;
    filter: brightness(0.45) saturate(0.7);
    z-index: 0;
  }
  .countdown-section::before,
  .countdown-section::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    height: 120px;
    z-index: 1;
    pointer-events: none;
  }
  .countdown-section::before {
    top: 0;
    background: linear-gradient(to bottom, var(--ivory), transparent);
  }
  .countdown-section::after {
    bottom: 0;
    background: linear-gradient(to top, var(--ivory), transparent);
  }
  .countdown-inner {
    position: relative;
    z-index: 1;
  }
  .countdown-inner {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
  }
  .countdown-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    max-width: 360px;
    margin: 0 auto;
  }
  .countdown-unit {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px 4px;
    background: rgba(0,0,0,0.25);
    border: 1px solid rgba(255,255,255,0.15);
  }
  .countdown-number {
    font-family: var(--font-serif);
    font-size: clamp(2rem, 7vw, 3.5rem);
    font-weight: 300;
    color: #fff;
    line-height: 1;
  }
  .countdown-label {
    font-family: var(--font-sans);
    font-size: 0.5rem;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.65);
    margin-top: 8px;
  }

  .countdown-section .section-label,
  .countdown-section .section-title {
    color: #fff;
  }
  .countdown-section .section-divider {
    background: rgba(255,255,255,0.3);
  }

  @media (min-width: 481px) {
    .countdown-grid { gap: 16px; max-width: 420px; }
    .countdown-unit { padding: 20px 8px; }
    .countdown-label { font-size: 0.55rem; letter-spacing: 3px; }
  }

  @media (min-width: 769px) {
    .countdown-section { padding: 100px 24px; }
    .countdown-grid { gap: 24px; max-width: 520px; }
    .countdown-unit {
      padding: 28px 12px;
      background: rgba(0,0,0,0.25);
      border: 1px solid rgba(255,255,255,0.15);
    }
    .countdown-label { font-size: 0.6rem; letter-spacing: 4px; margin-top: 12px; }
  }
`

function getTimeLeft() {
  const now = new Date()
  const diff = Math.max(0, WEDDING_DATE - now)
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function AnimatedNumber({ value }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {String(value).padStart(2, '0')}
    </motion.span>
  )
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft)
  const { ref, isInView } = useScrollAnimation()

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  const units = [
    { value: time.days, label: 'Zile' },
    { value: time.hours, label: 'Ore' },
    { value: time.minutes, label: 'Min' },
    { value: time.seconds, label: 'Sec' },
  ]

  return (
    <>
      <style>{css}</style>
      <section className="countdown-section">
        <div className="countdown-bg" />
        <motion.div
          className="countdown-inner"
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p className="section-label" variants={fadeUp}>Rezervă Data</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Numărătoarea Inversă</motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <motion.div className="countdown-grid" variants={fadeUp}>
            {units.map((unit) => (
              <div key={unit.label} className="countdown-unit">
                <div className="countdown-number">
                  <AnimatedNumber value={unit.value} />
                </div>
                <span className="countdown-label">{unit.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
