import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from './useScrollAnimation'

const WEDDING_DATE = new Date('2026-07-11T15:00:00')

const css = `
  .countdown-section {
    background: linear-gradient(160deg, var(--champagne-light) 0%, var(--ivory) 50%, var(--champagne-light) 100%);
    padding: 72px 20px;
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
    background: rgba(255,255,255,0.5);
    border: 1px solid var(--beige);
  }
  .countdown-number {
    font-family: var(--font-serif);
    font-size: clamp(2rem, 7vw, 3.5rem);
    font-weight: 300;
    color: var(--charcoal);
    line-height: 1;
  }
  .countdown-label {
    font-family: var(--font-sans);
    font-size: 0.5rem;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--gold);
    margin-top: 8px;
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
      background: transparent;
      border: none;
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
