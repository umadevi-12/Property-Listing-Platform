import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
  const navigate = useNavigate()
  const howRef = useRef(null)

  const scrollToHow = () => {
    const el = howRef.current
    if (!el) return

    // Try native smooth scroll first
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })

    // Fallback for fixed headers / custom scrollers
    const header = document.querySelector('header.fixed, nav.fixed, .fixed.top-0')
    const offset = header?.offsetHeight ?? 0
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section className="pt-8 md:pt-20">
      {/* Enhanced Hero Section */}
      <motion.div 
        className="text-center max-w-3xl mx-auto px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Find Your Dream Property
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-gray-600 mt-4 text-lg"
        >
          Search, filter, compare and contact agents — all in one fast, mobile-friendly platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => navigate('/listings')}
            className="px-6 py-3 rounded-2xl bg-blue-600 text-white shadow-card hover:bg-blue-700 transition transform hover:-translate-y-1"
          >
            Browse Listings
          </button>

          <button
            type="button"
            onClick={scrollToHow}
            className="px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-50 transition transform hover:-translate-y-1"
          >
            How it works
          </button>
        </motion.div>
      </motion.div>

      {/* Target section - Enhanced with icons and better styling */}
      <div ref={howRef} id="how" className="mt-16 grid md:grid-cols-3 gap-6 px-4">
        {[
          { 
            title: 'Smart Filters', 
            desc: 'Instant, multi-select filters for type, price, beds and amenities.',
            icon: '🔍'
          },
          { 
            title: 'Interactive Maps', 
            desc: 'Search by area and explore points of interest nearby.',
            icon: '🗺️'
          },
          { 
            title: 'Favorites & Compare', 
            desc: 'Save and compare properties side-by-side.',
            icon: '❤️'
          },
        ].map((f, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-card border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Additional Trust Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-20 text-center px-4"
      >
        <h2 className="text-2xl font-bold mb-6">Trusted by Thousands</h2>
        <div className="flex flex-wrap justify-center gap-8 opacity-70">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">10,000+</div>
            <div className="text-sm text-gray-600">Properties</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">5,000+</div>
            <div className="text-sm text-gray-600">Happy Users</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">50+</div>
            <div className="text-sm text-gray-600">Cities</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}