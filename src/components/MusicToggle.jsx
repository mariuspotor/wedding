import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const styles = {
  button: {
    position: 'fixed',
    bottom: 'max(20px, env(safe-area-inset-bottom, 0px))',
    right: '16px',
    zIndex: 1000,
    width: 48,
    height: 48,
    borderRadius: '50%',
    background: 'rgba(255, 254, 249, 0.92)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid var(--beige)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
  },
}

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const [hasFile, setHasFile] = useState(true)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio('/music.mp3')
    audio.loop = true
    audio.volume = 0.3
    audio.preload = 'auto'

    audio.addEventListener('error', () => setHasFile(false), { once: true })

    audioRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  if (!hasFile) return null

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  const barVariants = {
    playing: (i) => ({
      scaleY: [0.3, 1, 0.5, 0.8, 0.3],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        delay: i * 0.1,
        ease: 'easeInOut',
      },
    }),
    paused: { scaleY: 0.3 },
  }

  return (
    <motion.button
      style={styles.button}
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      title={playing ? 'Oprește muzica' : 'Pornește muzica'}
      aria-label={playing ? 'Oprește muzica' : 'Pornește muzica'}
    >
      <svg width="16" height="16" viewBox="0 0 16 16">
        {[0, 1, 2, 3].map((i) => (
          <motion.rect
            key={i}
            x={1 + i * 4}
            width="2.5"
            height="14"
            y="1"
            rx="1"
            fill="var(--gold)"
            style={{ originY: '100%', originX: '50%' }}
            custom={i}
            variants={barVariants}
            animate={playing ? 'playing' : 'paused'}
          />
        ))}
      </svg>
    </motion.button>
  )
}
