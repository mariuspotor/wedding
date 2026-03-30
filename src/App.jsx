import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Story from './components/Story'
import EventDetails from './components/EventDetails'
import Gallery from './components/Gallery'
import RSVP from './components/RSVP'
import Countdown from './components/Countdown'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navigation />
          <Hero />
          <EventDetails />
          <Story />
          <Gallery />
          <RSVP />
          <Countdown />
          <Footer />
          <MusicToggle />
        </>
      )}
    </>
  )
}
