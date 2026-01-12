'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Code, Briefcase, TestTube, Sparkles, Download } from 'lucide-react'
import { useEffect, useState } from 'react'

const roles = [
  { icon: Code, title: 'Full Stack Developer', color: 'text-web3-green', gradient: 'from-web3-green to-web3-green-light' },
  { icon: Briefcase, title: 'Product Owner', color: 'text-web3-green-light', gradient: 'from-web3-green-light to-web3-green' },
  { icon: TestTube, title: 'QA Engineer', color: 'text-web3-green-dark', gradient: 'from-web3-green-dark to-web3-green' },
]

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-6 lg:px-8">
      {/* Animated Background with Multiple Layers */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary Green Glow */}
        <div
          className="absolute w-96 h-96 bg-web3-green opacity-30 rounded-full blur-3xl animate-pulse-slow"
          style={{
            left: mousePosition.x / 20,
            top: mousePosition.y / 20,
            transition: 'all 0.3s ease-out',
          }}
        />
        {/* Secondary Darker Green Glow */}
        <div
          className="absolute w-96 h-96 bg-web3-green-dark opacity-25 rounded-full blur-3xl animate-pulse-slow"
          style={{
            right: mousePosition.x / 25,
            bottom: mousePosition.y / 25,
            transition: 'all 0.3s ease-out',
            animationDelay: '1s',
          }}
        />
        {/* Tertiary Light Green Glow */}
        <div
          className="absolute w-80 h-80 bg-web3-green-light opacity-20 rounded-full blur-3xl animate-float"
          style={{
            left: '50%',
            top: '30%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10B98108_1px,transparent_1px),linear-gradient(to_bottom,#10B98108_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const randomLeft = Math.random() * 100
          const randomTop = Math.random() * 100
          const randomDelay = Math.random() * 2
          const randomDuration = Math.random() * 3 + 2
          const randomOpacity = Math.random() * 0.5 + 0.2
          const randomY = Math.random() * -100 - 50
          
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-web3-green rounded-full"
              initial={{
                opacity: randomOpacity,
              }}
              animate={{
                y: [0, randomY, 0],
                opacity: [randomOpacity, 0.8, randomOpacity],
              }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                delay: randomDelay,
                ease: "easeInOut",
              }}
              style={{
                left: `${randomLeft}%`,
                top: `${randomTop}%`,
              }}
            />
          )
        })}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center">
          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-web3-green/10 rounded-full blur-3xl"
          />
          
          {/* Main Heading with Enhanced Styling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative inline-block mb-6"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold relative z-10"
            >
              <span className="gradient-text drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]">Ang Norman</span>
            </motion.h1>
            {/* Glow Effect Behind Text */}
            <motion.div
              className="absolute inset-0 bg-web3-green/20 blur-2xl -z-10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-4 relative"
          >
            Building Products from{' '}
            <span className="relative inline-block">
              <span className="text-web3-green font-semibold relative z-10">0 to 1</span>
              <motion.span
                className="absolute inset-0 bg-web3-green/20 blur-lg -z-10"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            Full Stack Developer • Product Owner • QA Engineer
          </motion.p>

          {/* Role Cards with Enhanced Styling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 max-w-4xl mx-auto"
          >
            {roles.map((role, index) => {
              const Icon = role.icon
              return (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.08, y: -8, rotateY: 5 }}
                  className="glass rounded-xl p-6 sm:p-8 web3-glow relative overflow-hidden group"
                >
                  {/* Animated Background Gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />
                  {/* Icon Container with Glow */}
                  <motion.div
                    className="relative mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${role.gradient} flex items-center justify-center web3-glow`}>
                      <Icon className={`w-8 h-8 text-white`} />
                    </div>
                    {/* Sparkle Effect */}
                    <motion.div
                      className="absolute -top-1 -right-1"
                      animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Sparkles className="w-4 h-4 text-web3-green" />
                    </motion.div>
                  </motion.div>
                  <p className="text-sm sm:text-base font-medium text-gray-300 relative z-10 group-hover:text-white transition-colors">
                    {role.title}
                  </p>
                  {/* Bottom Border Glow */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-web3-green to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA Buttons with Enhanced Styling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.a
              href="/resume2026.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="relative px-8 py-4 bg-gradient-to-r from-web3-green via-web3-green-light to-web3-green rounded-full font-semibold text-white web3-glow overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Download Resume
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Download size={20} />
                </motion.span>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-web3-green-dark to-web3-green"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            <motion.a
              href="#contact"
              className="relative px-8 py-4 glass rounded-full font-semibold text-white border-2 border-web3-green/50 overflow-hidden group"
              whileHover={{ scale: 1.05, borderColor: 'rgba(16, 185, 129, 1)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Get In Touch</span>
              <motion.div
                className="absolute inset-0 bg-web3-green/10"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          </motion.div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-gray-400 hover:text-web3-green transition-colors group"
          >
            <span className="text-sm mb-2 group-hover:text-web3-green transition-colors">Scroll</span>
            <motion.div
              className="relative"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown size={24} className="group-hover:text-web3-green transition-colors" />
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-web3-green/30 blur-md -z-10"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
            {/* Animated Line */}
            <motion.div
              className="w-0.5 h-12 bg-gradient-to-b from-web3-green to-transparent mt-2"
              animate={{
                height: [48, 60, 48],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

