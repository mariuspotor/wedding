import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, scaleIn, staggerContainer } from './useScrollAnimation'

const css = `
  .details-section {
    padding: 72px 20px;
    max-width: 1100px;
    margin: 0 auto;
  }
  .details-grid {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 12px;
  }
  .detail-card {
    background: var(--soft-white);
    border: 1px solid var(--beige);
    padding: 32px 24px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .detail-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    opacity: 0.5;
  }
  .detail-icon {
    margin-bottom: 20px;
    color: var(--gold);
  }
  .detail-type {
    font-family: var(--font-sans);
    font-size: 0.55rem;
    font-weight: 500;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 8px;
  }
  .detail-name {
    font-family: var(--font-serif);
    font-size: 1.4rem;
    font-weight: 400;
    font-style: italic;
    color: var(--charcoal);
    margin-bottom: 16px;
  }
  .detail-info {
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 300;
    line-height: 1.9;
    color: var(--charcoal-light);
    margin-bottom: 4px;
  }
  .detail-map-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 20px;
    padding: 14px 28px;
    min-height: 48px;
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--ivory);
    background: var(--gold);
    border: 1px solid var(--gold);
    cursor: pointer;
    transition: all 0.3s var(--ease-elegant);
    text-decoration: none;
    border-radius: 0;
  }
  .detail-map-btn:active {
    background: var(--gold-dark);
    border-color: var(--gold-dark);
  }

  @media (min-width: 769px) {
    .details-section { padding: 100px 24px; }
    .details-grid {
      flex-direction: row;
      gap: 32px;
    }
    .detail-card {
      flex: 1;
      padding: 44px 36px;
    }
    .detail-card::before { opacity: 0; transition: opacity 0.4s; }
    .detail-card:hover::before { opacity: 1; }
    .detail-card { transition: border-color 0.4s var(--ease-elegant); }
    .detail-card:hover { border-color: var(--gold); }
    .detail-name { font-size: 1.6rem; }
    .detail-map-btn {
      background: none;
      color: var(--gold);
    }
    .detail-map-btn:hover {
      background: var(--gold);
      color: var(--ivory);
    }
  }
`

const CeremonyIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M20 4 L20 36" />
    <path d="M12 12 Q20 4 28 12" />
    <path d="M8 20 Q20 8 32 20" />
    <circle cx="20" cy="36" r="2" fill="currentColor" stroke="none" />
  </svg>
)

const PartyIcon = () => (
  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M8 32 L20 8 L32 32 Z" />
    <circle cx="20" cy="14" r="3" />
    <path d="M14 24 L26 24" />
    <path d="M16 28 L24 28" />
  </svg>
)

export default function EventDetails() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <>
      <style>{css}</style>
      <section className="details-section" id="details">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p className="section-label" variants={fadeUp}>Sărbătoarea</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Detalii</motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <div className="details-grid">
            <motion.div className="detail-card" variants={scaleIn}>
              <div className="detail-icon"><CeremonyIcon /></div>
              <p className="detail-type">Cununia Religioasă</p>
              <h3 className="detail-name">Ceremonia</h3>
              <p className="detail-info">Sâmbătă, 11 Iulie 2026</p>
              <p className="detail-info">Ora 15:00</p>
              <p className="detail-info">Biserica din Borșa</p>
              <p className="detail-info">Borșa, Maramureș</p>
              <motion.a
                className="detail-map-btn"
                href="https://maps.google.com/?q=Biserica+Borsa+Maramures"
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.96 }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13C7 13 11.5 9 11.5 5.5C11.5 3 9.5 1 7 1Z" />
                  <circle cx="7" cy="5.5" r="1.5" />
                </svg>
                Deschide în Maps
              </motion.a>
            </motion.div>

            <motion.div className="detail-card" variants={scaleIn}>
              <div className="detail-icon"><PartyIcon /></div>
              <p className="detail-type">Petrecerea</p>
              <h3 className="detail-name">Cină &amp; Dans</h3>
              <p className="detail-info">Sâmbătă, 11 Iulie 2026</p>
              <p className="detail-info">Ora 18:00 — Până târziu</p>
              <p className="detail-info">Restaurant Borșa</p>
              <p className="detail-info">Borșa, Maramureș</p>
              <motion.a
                className="detail-map-btn"
                href="https://maps.google.com/?q=Borsa+Maramures"
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.96 }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M7 1C4.5 1 2.5 3 2.5 5.5C2.5 9 7 13 7 13C7 13 11.5 9 11.5 5.5C11.5 3 9.5 1 7 1Z" />
                  <circle cx="7" cy="5.5" r="1.5" />
                </svg>
                Deschide în Maps
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  )
}
