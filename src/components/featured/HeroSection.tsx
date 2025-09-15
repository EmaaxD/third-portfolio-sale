import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'
import { HERO_CONTENT } from '../../constants/content'
import { VARIANTS, TRANSITIONS, DELAYS } from '../../constants/animations'

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center relative z-10">
          {/* Main heading */}
          <motion.h1
            variants={VARIANTS.fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ ...TRANSITIONS.smooth, delay: DELAYS.hero }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-gray-50 mb-6"
          >
            {HERO_CONTENT.title.primary}{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              {HERO_CONTENT.title.highlight}
            </span>
          </motion.h1>
          
          <motion.h2
            variants={VARIANTS.fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ ...TRANSITIONS.smooth, delay: DELAYS.hero + 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-gray-50 mb-8"
          >
            {HERO_CONTENT.title.secondary}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={VARIANTS.fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ ...TRANSITIONS.smooth, delay: DELAYS.hero + 0.4 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={VARIANTS.fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ ...TRANSITIONS.smooth, delay: DELAYS.hero + 0.6 }}
            className="flex justify-center"
          >
            <motion.button
              variants={VARIANTS.hoverScale}
              whileHover="whileHover"
              whileTap="whileTap"
              className="group flex items-center space-x-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-glow hover:shadow-glow-lg transition-all duration-300"
            >
              <span>{HERO_CONTENT.cta.primary}</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <HiArrowRight size={20} />
              </motion.div>
            </motion.button>
          </motion.div>

          {/* Floating decorations */}
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute top-1/2 right-10 w-20 h-20 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full blur-xl"
          />
          
          <motion.div
            animate={{ 
              y: [-10, 10, -10],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
            className="absolute top-1/4 left-10 w-16 h-16 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-lg"
          />

          <motion.div
            animate={{ 
              y: [0, -15, 0],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: 'easeInOut',
              delay: 1
            }}
            className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-gradient-to-r from-orange-400/30 to-pink-400/30 rounded-full blur-lg"
          />
        </div>
      </div>

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-400/5 to-pink-400/5 pointer-events-none" />
    </section>
  )
}