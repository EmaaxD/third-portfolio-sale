import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiArrowRight, HiCode, HiColorSwatch } from 'react-icons/hi'
import { services } from '../../data/services'
import { VARIANTS, TRANSITIONS, DELAYS } from '../../constants/animations'
import { SERVICES_CONTENT } from '../../constants/content'

const IconMap = {
  HiCode,
  HiColorSwatch,
}

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 lg:px-8" id="about">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={VARIANTS.fadeInUp}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          transition={TRANSITIONS.smooth}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            {SERVICES_CONTENT.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {SERVICES_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = IconMap[service.icon as keyof typeof IconMap]
            
            return (
              <motion.div
                key={service.id}
                variants={VARIANTS.fadeInUp}
                initial="initial"
                animate={isInView ? "animate" : "initial"}
                transition={{ ...TRANSITIONS.smooth, delay: index * 0.2 }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.03,
                  transition: { duration: 0.4, ease: "easeOut" }
                }}
                className={`relative overflow-hidden rounded-3xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200/30 dark:border-gray-700/30 p-8 group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20`}
              >
                {/* Base Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Animated Background Orbs */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                  <motion.div 
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-full blur-3xl`}
                    whileHover={{ 
                      scale: 1.5, 
                      rotate: 90,
                      transition: { duration: 0.6 }
                    }}
                  />
                  <motion.div 
                    className={`absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr ${service.gradient} rounded-full blur-2xl`}
                    whileHover={{ 
                      scale: 1.3, 
                      rotate: -45,
                      transition: { duration: 0.8 }
                    }}
                  />
                </div>

                {/* Glassmorphism Overlay on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-white/10 dark:bg-white/5 backdrop-blur-sm"
                />

                {/* Gradient Border Effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.gradient} opacity-20 blur-sm`}
                />

                {/* Content */}
                <div className="relative z-20">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.15, 
                      rotate: 10,
                      transition: { duration: 0.3, ease: "easeOut" }
                    }}
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} text-white mb-6 shadow-lg group-hover:shadow-xl group-hover:shadow-purple-500/30 transition-all duration-300`}
                  >
                    {IconComponent && <IconComponent size={32} />}
                  </motion.div>

                  {/* Title */}
                  <motion.h3 
                    className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-4 group-hover:text-white dark:group-hover:text-white transition-all duration-500"
                    whileHover={{ scale: 1.02 }}
                  >
                    {service.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p 
                    className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed group-hover:text-white/90 dark:group-hover:text-white/90 transition-all duration-500"
                    whileHover={{ scale: 1.01 }}
                  >
                    {service.description}
                  </motion.p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.4, delay: (index * 0.2) + (featureIndex * 0.1) }}
                        className="flex items-center text-sm text-gray-600 dark:text-gray-300 group-hover:text-white/80 dark:group-hover:text-white/80 transition-all duration-500"
                      >
                        <motion.div 
                          className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient} mr-3 group-hover:scale-125 transition-transform duration-300`} 
                        />
                        {feature.title}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Learn More Button */}
                  <motion.button
                    whileHover={{ 
                      x: 8,
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    className="group/btn flex items-center space-x-2 text-gray-700 dark:text-gray-300 group-hover:text-white dark:group-hover:text-white font-semibold transition-all duration-500 bg-white/20 dark:bg-gray-700/20 group-hover:bg-white/30 dark:group-hover:bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm"
                  >
                    <span>Learn more</span>
                    <motion.div
                      whileHover={{ x: 5, scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HiArrowRight size={16} />
                    </motion.div>
                  </motion.button>
                </div>

                {/* Advanced Shimmer Effect */}
                <motion.div
                  initial={{ x: "-100%" }}
                  whileHover={{ 
                    x: "100%",
                    transition: { duration: 0.8, ease: "easeInOut" }
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform skew-x-12"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}