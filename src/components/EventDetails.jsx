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
    {/* Cross on top */}
    <line x1="20" y1="2" x2="20" y2="10" />
    <line x1="17" y1="5" x2="23" y2="5" />
    {/* Roof/gable */}
    <polyline points="8,18 20,10 32,18" />
    {/* Tower sides */}
    <rect x="15" y="18" width="10" height="8" />
    {/* Main nave */}
    <rect x="8" y="26" width="24" height="12" />
    {/* Door arch */}
    <path d="M17,38 L17,33 Q20,30 23,33 L23,38" />
    {/* Window */}
    <circle cx="20" cy="22" r="2" />
  </svg>
)

const PartyIcon = () => (
  <svg width="36" height="36" viewBox="0 0 640 480" fill="none" stroke="currentColor" strokeWidth="12" strokeMiterlimit="4">
    <path d="m309.301025,67.649803l-81.174026,-22.938072c-23.296188,74.85276 -52.698013,131.088699 -24.949432,217.257568c-3.018204,67.778656 -24.778961,134.832977 -39.154892,135.042725c-19.077347,0.277954 -41.545891,-5.119873 -40.590111,3.871674l-0.4505,6.8992c9.283958,7.384796 23.450142,14.33255 51.311363,24.057709c32.135849,6.541656 43.116455,5.633392 57.244415,5.833862l2.632767,-7.611115c3.4935,-10.097137 -8.460449,-11.67392 -33.974045,-23.953369c-16.413559,-7.899353 3.346786,-85.891907 31.178024,-140.743286c60.910477,-56.305176 63.298386,-141.278549 77.926437,-197.716911z" />
    <path d="m397.996002,25.278601l-87.05899,22.062899c18.366974,81.422508 21.194977,148.928505 92.653992,213.610497c33.299011,64.10199 48.932007,137.515991 35.786987,145.363007c-17.442993,10.411987 -41.033997,17.397003 -35.36499,25.178986l3.257996,6.60202c12.48999,1.865997 29.252014,0.730988 60.119019,-5.134003c33.113983,-11.076019 42.755981,-17.759003 55.888977,-25.095001l-1.622986,-8.420013c-2.153992,-11.169983 -14.016998,-6.259979 -44.080017,-4c-19.339996,1.45401 -42.638977,-80.97998 -46.177002,-146.372986c26.190002,-84.345001 -16.845001,-163.967308 -33.402985,-223.795296z" />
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
          <motion.p className="section-label" variants={fadeUp}>Nunta</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Detalii</motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <div className="details-grid">
            <motion.div className="detail-card" variants={scaleIn}>
              <div className="detail-icon"><CeremonyIcon /></div>
              {/* <p className="detail-type">Cununia Religioasă</p> */}
              <h3 className="detail-name">Cununia Religioasă</h3>
              <p className="detail-info" style={{ fontSize: '1rem' }}>Ora 17:30</p>
              <p className="detail-info" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Biserica Sf. Ap. Petru și Pavel</p>
              <p className="detail-info">Borșa, Maramureș</p>
              <motion.a
                className="detail-map-btn"
                href="https://maps.app.goo.gl/v8x8q2615ejgnxKP8"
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
              {/* <p className="detail-type">Petrecerea</p> */}
              <h3 className="detail-name">Petrecerea</h3>
              {/* <p className="detail-info">Sâmbătă, 11 Iulie 2026</p> */}
              <p className="detail-info" style={{ fontSize: '1rem' }}>Ora 19:00</p>
              <p className="detail-info" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sala de evenimente Nord</p>
              <p className="detail-info">Borșa, Maramureș</p>
              <motion.a
                className="detail-map-btn"
                href="https://maps.app.goo.gl/QHWZbF29u9hfrxUo6"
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
