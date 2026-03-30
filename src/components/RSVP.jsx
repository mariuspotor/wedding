import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from './useScrollAnimation'

const css = `
  .rsvp-section {
    padding: 72px 20px;
    max-width: 500px;
    margin: 0 auto;
  }
  .rsvp-form {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }
  .rsvp-field {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .rsvp-label {
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--warm-gray);
  }
  .rsvp-input {
    font-family: var(--font-serif);
    font-size: 1rem;
    font-weight: 300;
    padding: 14px 0;
    border: none;
    border-bottom: 1px solid var(--beige);
    background: transparent;
    color: var(--charcoal);
    outline: none;
    border-radius: 0;
    -webkit-appearance: none;
    transition: border-color 0.3s;
  }
  .rsvp-input:focus {
    border-color: var(--gold);
  }
  .rsvp-input::placeholder {
    color: var(--beige);
    font-style: italic;
  }
  .rsvp-radio-group {
    display: flex;
    gap: 12px;
  }
  .rsvp-radio {
    flex: 1;
    padding: 16px 12px;
    min-height: 52px;
    text-align: center;
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    border: 1px solid var(--beige);
    background: transparent;
    color: var(--charcoal-light);
    cursor: pointer;
    transition: all 0.3s var(--ease-elegant);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .rsvp-radio:active {
    border-color: var(--gold);
  }
  .rsvp-radio.active {
    background: var(--gold);
    border-color: var(--gold);
    color: var(--ivory);
  }
  .rsvp-select {
    font-family: var(--font-serif);
    font-size: 1rem;
    font-weight: 300;
    padding: 14px 0;
    border: none;
    border-bottom: 1px solid var(--beige);
    background: transparent;
    color: var(--charcoal);
    outline: none;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23C9A96E' stroke-width='1'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right center;
    transition: border-color 0.3s;
  }
  .rsvp-select:focus {
    border-color: var(--gold);
  }
  .rsvp-submit {
    margin-top: 8px;
    padding: 18px 40px;
    min-height: 52px;
    font-family: var(--font-sans);
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    color: var(--ivory);
    background: var(--gold);
    border: 1px solid var(--gold);
    cursor: pointer;
    transition: all 0.3s var(--ease-elegant);
  }
  .rsvp-submit:active {
    background: var(--gold-dark);
    border-color: var(--gold-dark);
  }
  .rsvp-submit:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .rsvp-success {
    text-align: center;
    padding: 40px 16px;
  }
  .rsvp-success-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    border: 1px solid var(--gold);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    color: var(--gold);
  }
  .rsvp-success-title {
    font-family: var(--font-serif);
    font-size: 1.6rem;
    font-weight: 300;
    font-style: italic;
    color: var(--charcoal);
    margin-bottom: 10px;
  }
  .rsvp-success-text {
    font-family: var(--font-sans);
    font-size: 0.82rem;
    font-weight: 300;
    color: var(--warm-gray);
    line-height: 1.8;
  }

  @media (min-width: 481px) {
    .rsvp-radio { font-size: 0.65rem; letter-spacing: 2px; }
  }

  @media (min-width: 769px) {
    .rsvp-section { padding: 100px 24px; max-width: 600px; }
    .rsvp-input { font-size: 1.1rem; }
    .rsvp-select { font-size: 1.1rem; }
    .rsvp-radio { padding: 16px 24px; font-size: 0.7rem; letter-spacing: 2px; }
    .rsvp-radio:hover { border-color: var(--gold); }
    .rsvp-submit:hover { background: var(--gold-dark); border-color: var(--gold-dark); }
    .rsvp-success-title { font-size: 1.8rem; }
  }
`

export default function RSVP() {
  const [form, setForm] = useState({ name: '', attending: '', guests: '1' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { ref, isInView } = useScrollAnimation()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.attending) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <>
      <style>{css}</style>
      <section className="rsvp-section" id="rsvp">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p className="section-label" variants={fadeUp}>Confirmă</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Confirmare Prezență</motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                className="rsvp-form"
                onSubmit={handleSubmit}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
              >
                <div className="rsvp-field">
                  <label className="rsvp-label" htmlFor="rsvp-name">Nume Complet</label>
                  <input
                    id="rsvp-name"
                    className="rsvp-input"
                    type="text"
                    placeholder="Numele tău"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    autoComplete="name"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    required
                  />
                </div>

                <div className="rsvp-field">
                  <label className="rsvp-label">Vei participa?</label>
                  <div className="rsvp-radio-group" role="group">
                    <button
                      type="button"
                      className={`rsvp-radio ${form.attending === 'yes' ? 'active' : ''}`}
                      onClick={() => setForm({ ...form, attending: 'yes' })}
                      aria-pressed={form.attending === 'yes'}
                    >
                      Cu Bucurie, Da
                    </button>
                    <button
                      type="button"
                      className={`rsvp-radio ${form.attending === 'no' ? 'active' : ''}`}
                      onClick={() => setForm({ ...form, attending: 'no' })}
                      aria-pressed={form.attending === 'no'}
                    >
                      Din Păcate, Nu
                    </button>
                  </div>
                </div>

                {form.attending === 'yes' && (
                  <motion.div
                    className="rsvp-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="rsvp-label" htmlFor="rsvp-guests">Număr de Invitați</label>
                    <select
                      id="rsvp-guests"
                      className="rsvp-select"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Persoană' : 'Persoane'}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="rsvp-submit"
                  disabled={!form.name || !form.attending || submitting}
                  whileTap={{ scale: 0.97 }}
                >
                  {submitting ? 'Se trimite...' : 'Trimite Răspunsul'}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="rsvp-success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="rsvp-success-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 13L9 17L19 7" />
                  </svg>
                </div>
                <h3 className="rsvp-success-title">Mulțumim</h3>
                <p className="rsvp-success-text">
                  Răspunsul tău a fost primit, {form.name}.<br />
                  {form.attending === 'yes'
                    ? 'Abia așteptăm să sărbătorim împreună!'
                    : 'Ne va fi dor de tine. Te purtăm în gând.'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  )
}
