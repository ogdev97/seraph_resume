'use client'

import { motion } from 'framer-motion'
import { Target, Rocket, Users, Zap } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Product-First Mindset',
    description: 'Focus on solving real problems with user-centric solutions',
  },
  {
    icon: Rocket,
    title: '0-1 Product Ownership',
    description: 'Experience taking products from concept to market launch',
  },
  {
    icon: Users,
    title: 'Cross-Functional Leadership',
    description: 'Collaborate effectively with design, engineering, and business teams',
  },
  {
    icon: Zap,
    title: 'Quality Assurance',
    description: 'Ensuring robust, scalable, and maintainable code and products',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            A passionate full stack developer and product owner with a proven track record of building products from the ground up. 
            I combine technical expertise with product vision to deliver exceptional user experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-xl p-6 sm:p-8 web3-glow"
              >
                <Icon className="w-10 h-10 text-web3-green mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-white">{value.title}</h3>
                <p className="text-gray-400 text-sm sm:text-base">{value.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto"
        >
          {[
            { label: 'Products Launched', value: '3+' },
            { label: 'Years Web3 Experience', value: '6+' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center glass rounded-xl p-6"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm sm:text-base text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

