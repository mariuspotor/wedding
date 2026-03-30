import { motion } from 'framer-motion'

const loaderStyles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--ivory)',
  },
  ring: {
    width: 60,
    height: 60,
    border: '1px solid var(--beige)',
    borderTop: '1px solid var(--gold)',
    borderRadius: '50%',
  },
  text: {
    marginTop: 28,
    fontFamily: 'var(--font-serif)',
    fontSize: '1.2rem',
    fontWeight: 300,
    fontStyle: 'italic',
    color: 'var(--warm-gray)',
    letterSpacing: '2px',
  },
}

export default function Loader({ onComplete }) {
  return (
    <motion.div
      style={loaderStyles.overlay}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        style={loaderStyles.ring}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
      />
      <motion.p
        style={loaderStyles.text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        O poveste de dragoste
      </motion.p>
    </motion.div>
  )
}
