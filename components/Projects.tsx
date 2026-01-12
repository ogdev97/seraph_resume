'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Code, Zap } from 'lucide-react'

const projects = [
  {
    title: 'Web3 DeFi Platform',
    description: 'Built a decentralized finance platform with smart contract integration, real-time trading, and portfolio management.',
    tech: ['React', 'Next.js', 'Solidity', 'Web3.js', 'TypeScript'],
    category: 'Full Stack',
    icon: Code,
    gradient: 'from-web3-green to-web3-green-light',
  },
  {
    title: 'Product Management Dashboard',
    description: 'Created a comprehensive product management tool with analytics, roadmap planning, and team collaboration features.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'GraphQL'],
    category: 'Product',
    icon: Zap,
    gradient: 'from-web3-green-light to-web3-green-dark',
  },
  {
    title: 'E-commerce Platform',
    description: 'Developed a scalable e-commerce solution with payment integration, inventory management, and admin dashboard.',
    tech: ['Next.js', 'Python', 'MongoDB', 'Stripe'],
    category: 'Full Stack',
    icon: Code,
    gradient: 'from-web3-green-dark to-web3-green',
  },
  {
    title: 'QA Automation Framework',
    description: 'Built an automated testing framework reducing testing time by 70% and improving test coverage across multiple projects.',
    tech: ['Python', 'Selenium', 'Pytest', 'CI/CD'],
    category: 'QA',
    icon: Zap,
    gradient: 'from-web3-green to-web3-green-darker',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-web3-darker/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Showcasing products built from 0-1 with focus on quality and user experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass rounded-xl p-6 sm:p-8 web3-glow group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${project.gradient} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">{project.title}</h3>
                  <div className="flex gap-2">
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-gray-400 hover:text-web3-green transition-colors"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-gray-400 hover:text-web3-green transition-colors"
                    >
                      <Github size={20} />
                    </motion.a>
                  </div>
                </div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.gradient} text-white mb-4`}>
                  {project.category}
                </span>
                <p className="text-gray-400 text-sm sm:text-base mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs text-gray-300 bg-web3-dark border border-web3-green/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

