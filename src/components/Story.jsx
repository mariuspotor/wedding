import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from './useScrollAnimation'

const program = [
  {
    time: '14:30',
    title: 'Sosirea Invitaților',
    desc: 'Bun venit & aperitiv',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M16 4C11 4 7 8 7 13C7 19 16 28 16 28C16 28 25 19 25 13C25 8 21 4 16 4Z" />
        <circle cx="16" cy="13" r="3" />
      </svg>
    ),
  },
  {
    time: '15:00',
    title: 'Cununia Religioasă',
    desc: 'Ceremonia la biserică',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M16 4L16 24" />
        <path d="M10 10Q16 4 22 10" />
        <path d="M7 16Q16 6 25 16" />
        <circle cx="16" cy="26" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    time: '16:00',
    title: 'Cocktail',
    desc: 'Aperitive, băuturi & socializare',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M10 6L16 16L22 6" />
        <line x1="16" y1="16" x2="16" y2="26" />
        <line x1="11" y1="26" x2="21" y2="26" />
        <circle cx="18" cy="10" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    time: '18:00',
    title: 'Cina Festivă',
    desc: 'Un festin tradițional cu preparate alese',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <ellipse cx="16" cy="18" rx="10" ry="4" />
        <path d="M6 18C6 14 10 12 16 12C22 12 26 14 26 18" />
        <line x1="16" y1="6" x2="16" y2="10" />
        <circle cx="16" cy="5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    time: '20:00',
    title: 'Toasturi & Discursuri',
    desc: 'Cuvinte de suflet de la familie și prieteni',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M8 22L8 10Q8 6 12 6L20 6Q24 6 24 10L24 22" />
        <line x1="8" y1="22" x2="24" y2="22" />
        <line x1="16" y1="22" x2="16" y2="27" />
        <line x1="12" y1="27" x2="20" y2="27" />
      </svg>
    ),
  },
  {
    time: '21:00',
    title: 'Primul Dans',
    desc: 'Momentul pe care l-am așteptat',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="8" r="2.5" />
        <circle cx="20" cy="8" r="2.5" />
        <path d="M12 11C12 11 8 16 10 22C11 25 14 26 16 26C18 26 21 25 22 22C24 16 20 11 20 11" />
      </svg>
    ),
  },
  {
    time: '21:30',
    title: 'Petrecere & Dans',
    desc: 'Muzică, voie bună & distracție până în zori',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M10 26L10 10L24 7L24 23" />
        <circle cx="7" cy="26" r="3" />
        <circle cx="21" cy="23" r="3" />
        <line x1="10" y1="16" x2="24" y2="13" />
      </svg>
    ),
  },
]

const css = `
  .program-section {
    background: var(--soft-white);
    padding: 72px 20px;
  }
  .program-inner {
    max-width: 640px;
    margin: 0 auto;
  }

  .program-timeline {
    position: relative;
    padding: 0;
  }
  .program-timeline::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--beige);
    transform: translateX(-50%);
  }

  .program-item {
    position: relative;
    display: flex;
    align-items: flex-start;
    margin-bottom: 0;
    min-height: 90px;
  }
  .program-item:last-child {
    min-height: auto;
  }

  .program-dot {
    position: absolute;
    left: 50%;
    top: 0;
    width: 36px;
    height: 36px;
    transform: translateX(-50%);
    z-index: 2;
    background: var(--ivory);
    border: 1px solid var(--beige);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gold);
    box-shadow: 0 0 0 5px var(--soft-white);
  }
  .program-dot svg {
    width: 16px;
    height: 16px;
  }

  .program-left,
  .program-right {
    width: 50%;
    padding-top: 4px;
  }
  .program-left {
    text-align: right;
    padding-right: 32px;
  }
  .program-right {
    text-align: left;
    padding-left: 32px;
  }

  

  .program-time {
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--gold);
    line-height: 1.6;
  }

  .program-title {
    font-family: var(--font-serif);
    font-size: 1.2rem;
    font-weight: 400;
    font-style: italic;
    color: var(--charcoal);
    line-height: 1.3;
    margin-bottom: 3px;
  }
  .program-desc {
    font-family: var(--font-sans);
    font-size: 0.72rem;
    font-weight: 300;
    color: var(--warm-gray);
    line-height: 1.5;
  }

  @media (max-width: 520px) {
    .program-timeline::before {
      left: 18px;
    }
    .program-item {
      flex-direction: column;
      padding-left: 48px;
      min-height: auto;
      margin-bottom: 32px;
    }
    .program-item:last-child { margin-bottom: 0; }
    .program-dot {
      left: 18px;
      width: 32px;
      height: 32px;
    }
    .program-dot svg { width: 14px; height: 14px; }
    .program-left,
    .program-right {
      width: 100%;
      text-align: left;
      padding: 0;
    }
    
    .program-left { order: 0 !important; }
    .program-right { order: 1 !important; }
    .program-time { margin-bottom: 2px; }
  }

  @media (min-width: 769px) {
    .program-section { padding: 100px 24px; }
    .program-inner { max-width: 720px; }
    .program-dot { width: 40px; height: 40px; }
    .program-dot svg { width: 18px; height: 18px; }
    .program-left { padding-right: 40px; }
    .program-right { padding-left: 40px; }
    
    .program-title { font-size: 1.35rem; }
    .program-item { min-height: 100px; }
  }
`

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function ProgramItem({ item }) {
  const { ref, isInView } = useScrollAnimation()

  return (
    <motion.div
      className="program-item"
      ref={ref}
      variants={itemVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      <div className="program-left">
        <p className="program-time">{item.time}</p>
      </div>

      <div className="program-dot">{item.icon}</div>

      <div className="program-right">
        <h3 className="program-title">{item.title}</h3>
        <p className="program-desc">{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Story() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <>
      <style>{css}</style>
      <section className="program-section" id="story">
        <motion.div
          className="program-inner"
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p className="section-label" variants={fadeUp}>11 Iulie 2026</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Programul Zilei</motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <div className="program-timeline">
            {program.map((item, i) => (
              <ProgramItem key={i} item={item} />
            ))}
          </div>
        </motion.div>
      </section>
    </>
  )
}
