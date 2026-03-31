import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation, fadeUp, scaleIn, staggerContainer } from './useScrollAnimation'

const CAPTIONS = [
  'Anca & Marius',
  'Borșa, Maramureș',
  'Munții Rodnei',
]

const FALLBACK_COLORS = [
  { bg: '#E8DDD3', accent: '#C9A96E' },
  { bg: '#D4C5B5', accent: '#A8894E' },
  { bg: '#E0D5C8', accent: '#B89E78' },
]

const photos = Array.from({ length: 3 }, (_, i) => ({
  id: i,
  src: `/photos/${i + 1}.webp`,
  caption: CAPTIONS[i],
  fallback: FALLBACK_COLORS[i],
}))

const css = `
  .gallery-section {
    background: var(--soft-white);
    padding: 72px 16px;
  }
  .gallery-inner {
    max-width: 1100px;
    margin: 0 auto;
  }
  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    grid-auto-rows: 200px;
  }
  .gallery-item {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    border: 1px solid var(--beige);
    -webkit-user-select: none;
    user-select: none;
  }
  
  .gallery-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .gallery-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-serif);
    font-size: 1.4rem;
    font-weight: 300;
    font-style: italic;
  }
  .gallery-overlay {
    position: absolute;
    inset: 0;
    background: rgba(44, 44, 44, 0);
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .lightbox {
    position: fixed;
    inset: 0;
    z-index: 2000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    touch-action: none;
  }
  .lightbox-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(44, 44, 44, 0.9);
  }
  .lightbox-content {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 92vw;
    max-height: 80vh;
    display: flex;
    align-items: center;
    justify-content: center;
    touch-action: pan-y;
  }
  .lightbox-content img {
    width: 100%;
    height: 100%;
    max-height: 80vh;
    object-fit: contain;
    display: block;
  }
  .lightbox-content-fallback {
    width: 100%;
    aspect-ratio: 3/4;
    max-height: 75vh;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-serif);
    font-size: clamp(1.6rem, 5vw, 3rem);
    font-weight: 300;
    font-style: italic;
    border: 1px solid rgba(255,255,255,0.1);
  }
  .lightbox-close {
    position: absolute;
    top: max(16px, var(--safe-top));
    right: 16px;
    z-index: 2;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    cursor: pointer;
    background: rgba(0,0,0,0.3);
    border: none;
    border-radius: 50%;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  .lightbox-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    cursor: pointer;
    background: rgba(0,0,0,0.25);
    border: none;
    border-radius: 50%;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  .lightbox-prev { left: 12px; }
  .lightbox-next { right: 12px; }
  .lightbox-counter {
    position: absolute;
    bottom: max(20px, var(--safe-bottom));
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    font-family: var(--font-sans);
    font-size: 0.65rem;
    font-weight: 400;
    letter-spacing: 2px;
    color: rgba(255,255,255,0.6);
  }

  @media (min-width: 481px) {
    .gallery-grid {
      gap: 12px;
      grid-auto-rows: 180px;
    }
    .gallery-placeholder { font-size: 1.6rem; }
    .gallery-section { padding: 72px 20px; }
  }

  @media (min-width: 769px) {
    .gallery-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      grid-auto-rows: 220px;
    }
    
    .gallery-placeholder {
      font-size: 2rem;
      transition: transform 0.6s var(--ease-elegant);
    }
    .gallery-img {
      transition: transform 0.6s var(--ease-elegant);
    }
    .gallery-item:hover .gallery-img,
    .gallery-item:hover .gallery-placeholder {
      transform: scale(1.05);
    }
    .gallery-item:hover .gallery-overlay {
      background: rgba(44, 44, 44, 0.15);
    }
    .gallery-section { padding: 100px 24px; }
    .lightbox { padding: 40px; }
    .lightbox-content { max-width: 700px; }
  }
`

function GalleryImage({ photo }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div
        className="gallery-placeholder"
        style={{ background: photo.fallback.bg, color: photo.fallback.accent }}
      >
        {photo.caption}
      </div>
    )
  }

  return (
    <>
      {!loaded && (
        <div
          className="gallery-placeholder"
          style={{ background: photo.fallback.bg, position: 'absolute', inset: 0 }}
        />
      )}
      <img
        className="gallery-img"
        src={photo.src}
        alt={photo.caption}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const { ref, isInView } = useScrollAnimation()
  const touchRef = useRef({ startX: 0, startY: 0 })
  const [imgErrors, setImgErrors] = useState({})

  const closeLightbox = () => setLightbox(null)
  const next = useCallback(() => setLightbox((p) => (p + 1) % photos.length), [])
  const prev = useCallback(() => setLightbox((p) => (p - 1 + photos.length) % photos.length), [])

  const onTouchStart = (e) => {
    touchRef.current.startX = e.touches[0].clientX
    touchRef.current.startY = e.touches[0].clientY
  }

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchRef.current.startX
    const dy = e.changedTouches[0].clientY - touchRef.current.startY
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      dx > 0 ? prev() : next()
    }
  }

  return (
    <>
      <style>{css}</style>
      <section className="gallery-section" id="gallery">
        <motion.div
          className="gallery-inner"
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p className="section-label" variants={fadeUp}>Momente</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>Galeria Noastră</motion.h2>
          <motion.div className="section-divider" variants={fadeUp} />

          <div className="gallery-grid">
            {photos.map((photo, i) => (
              <motion.div
                key={photo.id}
                className="gallery-item"
                variants={scaleIn}
                onClick={() => setLightbox(i)}
                whileTap={{ scale: 0.97 }}
              >
                <GalleryImage photo={photo} />
                <div className="gallery-overlay" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="lightbox-backdrop" onClick={closeLightbox} />
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Închide">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4L16 16M16 4L4 16" />
              </svg>
            </button>
            <button className="lightbox-nav lightbox-prev" onClick={prev} aria-label="Anterior">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M10 3L5 8L10 13" />
              </svg>
            </button>
            <button className="lightbox-nav lightbox-next" onClick={next} aria-label="Următor">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 3L11 8L6 13" />
              </svg>
            </button>
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              key={lightbox}
            >
              {imgErrors[lightbox] ? (
                <div
                  className="lightbox-content-fallback"
                  style={{
                    background: photos[lightbox].fallback.bg,
                    color: photos[lightbox].fallback.accent,
                  }}
                >
                  {photos[lightbox].caption}
                </div>
              ) : (
                <img
                  src={photos[lightbox].src}
                  alt={photos[lightbox].caption}
                  onError={() => setImgErrors(prev => ({ ...prev, [lightbox]: true }))}
                />
              )}
            </motion.div>
            <span className="lightbox-counter">{lightbox + 1} / {photos.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
