import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from './useScrollAnimation'

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx3IIDoyL7pp0SAlgCQvD-lue2W-x-FyNg281uJHHjLwk5VvGnH6MFooyD4vbZsNQi0MQ/exec'

const MENU_OPTIONS = [
  { value: 'normal', label: 'Meniu normal' },
  { value: 'vegetarian', label: 'Meniu vegetarian' },
  { value: 'vegan', label: 'Meniu vegan' },
]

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
    position: relative;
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
    padding: 14px 28px 14px 0;
    border: none;
    border-bottom: 1px solid var(--beige);
    background: transparent;
    color: var(--charcoal);
    outline: none;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0;
    width: 100%;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23C9A96E' stroke-width='1'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 4px center;
    transition: border-color 0.3s;
  }
  .rsvp-select:focus {
    border-color: var(--gold);
  }
  .rsvp-participant-block {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--beige);
  }
  .rsvp-participant-label {
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--gold);
  }
  .rsvp-add-child {
    align-self: flex-start;
    padding: 10px 0;
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--warm-gray);
    background: none;
    border: none;
    border-bottom: 1px solid var(--beige);
    cursor: pointer;
    transition: color 0.3s, border-color 0.3s;
  }
  .rsvp-add-child:hover {
    color: var(--gold);
    border-color: var(--gold);
  }
  .rsvp-child-row {
    display: flex;
    align-items: flex-end;
    gap: 12px;
  }
  .rsvp-child-row .rsvp-input {
    flex: 1;
  }
  .rsvp-remove-child {
    padding: 8px 10px;
    background: none;
    border: 1px solid #e8a0a0;
    border-radius: 2px;
    color: #c0392b;
    cursor: pointer;
    font-size: 1.3rem;
    line-height: 1;
    transition: background 0.2s, color 0.2s;
    flex-shrink: 0;
  }
  .rsvp-remove-child:hover {
    background: #c0392b;
    color: white;
    border-color: #c0392b;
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
  .rsvp-loading-overlay {
    position: absolute;
    inset: 0;
    background: rgba(253, 252, 249, 0.88);
    backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    z-index: 10;
    border-radius: inherit;
  }
  .rsvp-spinner {
    width: 36px;
    height: 36px;
    border: 1.5px solid rgba(0,0,0,0.08);
    border-top-color: var(--gold);
    border-radius: 50%;
    animation: rsvp-spin 0.9s linear infinite;
  }
  @keyframes rsvp-spin {
    to { transform: rotate(360deg); }
  }
  .rsvp-loading-text {
    font-family: var(--font-sans);
    font-size: 0.6rem;
    font-weight: 500;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--warm-gray);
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

const BLANK_ADULT = { name: '', menu: 'normal' }

export default function RSVP() {
  const [form, setForm] = useState({
    attending: '',
    noAttendeeName: '',
    adultCount: 1,
    adults: [{ ...BLANK_ADULT }],
    children: [],
    accommodation: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)
  const successRef = (node) => {
    if (node) setTimeout(() => node.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300)
  }
  const { ref, isInView } = useScrollAnimation()

  const setAdultCount = (count) => {
    const adults = count === 2
      ? [form.adults[0] || { ...BLANK_ADULT }, form.adults[1] || { ...BLANK_ADULT }]
      : [form.adults[0] || { ...BLANK_ADULT }]
    setForm({ ...form, adultCount: count, adults })
  }

  const updateAdult = (index, field, value) => {
    const adults = form.adults.map((a, i) => i === index ? { ...a, [field]: value } : a)
    setForm({ ...form, adults })
  }

  const addChild = () => {
    setForm({ ...form, children: [...form.children, { name: '' }] })
  }

  const updateChild = (index, value) => {
    const children = form.children.map((c, i) => i === index ? { name: value } : c)
    setForm({ ...form, children })
  }

  const removeChild = (index) => {
    setForm({ ...form, children: form.children.filter((_, i) => i !== index) })
  }

  const isValid =
    (form.attending === 'no' && form.noAttendeeName.trim() !== '') ||
    (form.attending === 'yes' &&
      form.adults.every(a => a.name.trim()) &&
      form.accommodation !== '')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.attending || !isValid) return
    setSubmitting(true)
    setError(false)
    try {
      const res = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({
          attending: form.attending,
          noAttendeeName: form.noAttendeeName,
          adultCount: form.adultCount,
          adults: form.adults,
          children: form.children,
          accommodation: form.accommodation,
        }),
      })
      if (!res.ok) throw new Error('Network error')
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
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
                {/* Attendance */}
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

                <AnimatePresence>
                  {form.attending === 'no' && (
                    <motion.div
                      key="no-name"
                      className="rsvp-field"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <label className="rsvp-label" htmlFor="no-attendee-name">Nume complet</label>
                      <input
                        id="no-attendee-name"
                        className="rsvp-input"
                        type="text"
                        placeholder="Numele tău"
                        value={form.noAttendeeName}
                        onChange={(e) => setForm({ ...form, noAttendeeName: e.target.value })}
                        autoComplete="name"
                        autoCapitalize="words"
                        required
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {form.attending === 'yes' && (
                    <motion.div
                      key="yes-fields"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '28px' }}
                    >
                      {/* Adult count */}
                      <div className="rsvp-field">
                        <label className="rsvp-label">Număr adulți</label>
                        <div className="rsvp-radio-group" role="group">
                          <button
                            type="button"
                            className={`rsvp-radio ${form.adultCount === 1 ? 'active' : ''}`}
                            onClick={() => setAdultCount(1)}
                            aria-pressed={form.adultCount === 1}
                          >
                            1 Persoană
                          </button>
                          <button
                            type="button"
                            className={`rsvp-radio ${form.adultCount === 2 ? 'active' : ''}`}
                            onClick={() => setAdultCount(2)}
                            aria-pressed={form.adultCount === 2}
                          >
                            2 Persoane
                          </button>
                        </div>
                      </div>

                      {/* Per-adult blocks */}
                      {form.adults.map((adult, i) => (
                        <div key={i} className="rsvp-participant-block">
                          <span className="rsvp-participant-label">
                            Participant {form.adultCount > 1 ? i + 1 : ''}
                          </span>
                          <div className="rsvp-field">
                            <label className="rsvp-label" htmlFor={`adult-name-${i}`}>Nume complet</label>
                            <input
                              id={`adult-name-${i}`}
                              className="rsvp-input"
                              type="text"
                              placeholder="Numele tău"
                              value={adult.name}
                              onChange={(e) => updateAdult(i, 'name', e.target.value)}
                              autoComplete="name"
                              autoCapitalize="words"
                              required
                            />
                          </div>
                          <div className="rsvp-field">
                            <label className="rsvp-label" htmlFor={`adult-menu-${i}`}>Preferință meniu</label>
                            <select
                              id={`adult-menu-${i}`}
                              className="rsvp-select"
                              value={adult.menu}
                              onChange={(e) => updateAdult(i, 'menu', e.target.value)}
                            >
                              {MENU_OPTIONS.map(o => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}

                      {/* Children */}
                      <div className="rsvp-participant-block">
                        <span className="rsvp-participant-label">Copii (opțional)</span>
                        {form.children.map((child, i) => (
                          <div key={i} className="rsvp-child-row">
                            <input
                              className="rsvp-input"
                              type="text"
                              placeholder={`Numele copilului ${i + 1}`}
                              value={child.name}
                              onChange={(e) => updateChild(i, e.target.value)}
                              autoCapitalize="words"
                            />
                            <button
                              type="button"
                              className="rsvp-remove-child"
                              onClick={() => removeChild(i)}
                              aria-label="Șterge copil"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                        <button type="button" className="rsvp-add-child" onClick={addChild}>
                          + Adaugă copil
                        </button>
                      </div>

                      {/* Accommodation */}
                      <div className="rsvp-field">
                        <label className="rsvp-label">Aveți nevoie de cazare?</label>
                        <div className="rsvp-radio-group" role="group">
                          <button
                            type="button"
                            className={`rsvp-radio ${form.accommodation === 'yes' ? 'active' : ''}`}
                            onClick={() => setForm({ ...form, accommodation: 'yes' })}
                            aria-pressed={form.accommodation === 'yes'}
                          >
                            Da
                          </button>
                          <button
                            type="button"
                            className={`rsvp-radio ${form.accommodation === 'no' ? 'active' : ''}`}
                            onClick={() => setForm({ ...form, accommodation: 'no' })}
                            aria-pressed={form.accommodation === 'no'}
                          >
                            Nu
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {submitting && (
                  <motion.div
                    className="rsvp-loading-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="rsvp-spinner" />
                    <span className="rsvp-loading-text">Vă rugăm așteptați...</span>
                  </motion.div>
                )}
                  <motion.button
                    type="submit"
                    className="rsvp-submit"
                    disabled={!form.attending || !isValid}
                    whileTap={{ scale: 0.97 }}
                  >
                    Trimite Răspunsul
                  </motion.button>
                {error && (
                  <p style={{ marginTop: '1rem', color: 'var(--warm-gray)', fontSize: '0.85rem', textAlign: 'center' }}>
                    A apărut o eroare. Te rugăm să încerci din nou sau să ne contactezi direct.
                  </p>
                )}
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="rsvp-success"
                ref={successRef}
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
                  Răspunsul tău a fost primit
                  {form.attending === 'yes' && form.adults[0]?.name ? `, ${form.adults[0].name}` : ''}
                  {form.attending === 'no' && form.noAttendeeName ? `, ${form.noAttendeeName}` : ''}.
                  <br />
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
