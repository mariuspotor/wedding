import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from './useScrollAnimation'

const css = `
  .footer {
    padding: 64px 20px calc(40px + var(--safe-bottom));
    text-align: center;
    background: var(--ivory);
  }
  .footer-inner {
    max-width: 500px;
    margin: 0 auto;
  }
  .footer-monogram {
    font-family: var(--font-serif);
    font-size: 2.4rem;
    font-weight: 300;
    font-style: italic;
    color: var(--gold);
    margin-bottom: 20px;
  }
  .footer-message {
    font-family: var(--font-serif);
    font-size: 1.15rem;
    font-weight: 300;
    font-style: italic;
    color: var(--charcoal);
    line-height: 1.8;
    margin-bottom: 20px;
  }
  .footer-date {
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    color: var(--warm-gray);
    margin-bottom: 32px;
  }
  .footer-line {
    width: 36px;
    height: 1px;
    background: var(--beige);
    margin: 0 auto 20px;
  }
  .footer-credit {
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 300;
    color: var(--beige);
    letter-spacing: 1px;
  }

  @media (min-width: 769px) {
    .footer { padding: 80px 24px 48px; }
    .footer-inner { max-width: 600px; }
    .footer-monogram { font-size: 2.8rem; margin-bottom: 24px; }
    .footer-message { font-size: 1.3rem; margin-bottom: 24px; }
    .footer-date { letter-spacing: 4px; margin-bottom: 40px; }
  }
`

export default function Footer() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <>
      <style>{css}</style>
      <footer className="footer">
        <motion.div
          className="footer-inner"
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div className="footer-monogram" variants={fadeUp}>
            A &amp; M
          </motion.div>
          <motion.p className="footer-message" variants={fadeUp}>
            Două inimi, un singur început frumos.<br />
            Abia așteptăm să împărtășim această zi cu voi.
          </motion.p>
          <motion.p className="footer-date" variants={fadeUp}>
            11 Iulie 2026
          </motion.p>
          <motion.div className="footer-line" variants={fadeUp} />
          <motion.p className="footer-credit" variants={fadeUp}>
            Făcut cu dragoste
          </motion.p>
        </motion.div>
      </footer>
    </>
  )
}
