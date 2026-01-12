'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'

const experiences = [
    {
        role: 'Product Owner & Founding Software Engineer',
        company: 'CookApp & GoalGuru',
        location: 'Remote',
        period: '2025 - Present',
        description: [
          'Developed a hackathon winner social app under Aptos blockchain Cook App',
          'Led the full product lifecycle — from concept to live demo — covering backend architecture, smart contract design, and frontend development',
          'Smart Contract Development: Built and deployed on-chain logic to record alpha staking, reputation points, and reward distribution on Aptos.',
          'Frontend Engineering: Integrated a Tinder-swipe UI library to gamify content discovery and user engagement.',
          'Hackathon Delivery: Coordinated team tasks, pitched the project, and optimized demo performance for live judging.',
          'Rebranding to EVM Chain under BSC for GoalGuru'
        ],
    },
  {
    role: 'Senior Product QA Engineer',
    company: 'Bedrock/RockX',
    location: 'Remote ',
    period: '2024 - Present',
    description: [
      'Develop and maintain comprehensive test plans for APIs and backend services.',
      'Perform manual + automated testing on EVM chains (and/or Solana, Aptos, etc.).',
      'Lead QA strategy for Web3/DeFi products across web apps, dApps, smart contracts, APIs, back-end services, and integrations.',
      'Design and maintain automated test frameworks for UI + API + blockchain interactions using Playwright and Synpress',
      'Collaborated with cross-functional teams to define product roadmap and helped in design product features',
    ],
  },
  {
    role: 'Senior Frontend Developer',
    company: 'Kincho Tech Marketing',
    location: 'Kuala Lumpur, Malaysia',
    period: '2023 - 2024',
    description: [
      'Developed and maintained multiple web applications',
      'Mentored junior developers and conducted code reviews',
      'Optimized application performance and improved user experience',
      'Supervise and developed the front-end requirements for a mobile sports app'
    ],
  },
  {
    role: 'Full Stack Web3 Developer',
    company: 'Techtants',
    location: 'Penang, Malaysia',
    period: '2020 - 2023',
    description: [
      'Led product development from concept to launch, managing full product lifecycle 0-1',
      'Built scalable full-stack applications using modern web technologies',
      'Designing the fundamental structure of smart contracts based on various standards such as ERC20, ERC721, and ERC1155 using Solidity',
      'Collaborated with cross-functional teams to define product roadmap and features',
    ],
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-web3-darker/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Building products and leading teams through the entire product lifecycle
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass rounded-xl p-6 sm:p-8 web3-glow relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div className="mb-4 sm:mb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="w-5 h-5 text-web3-green" />
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">{exp.role}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-web3-green-light mb-2">
                    <span className="text-base sm:text-lg font-medium">{exp.company}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="space-y-2 mt-4">
                {exp.description.map((item, i) => {
                  // Check if this is the first experience and first item (Cook App mention)
                  const isCookAppItem = index === 0 && i === 0
                  
                  return (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.2 + i * 0.1 }}
                      className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
                    >
                      <span className="text-web3-green mt-1.5 flex-shrink-0">▹</span>
                      <span>
                        {isCookAppItem ? (
                          <>
                            Developed a hackathon winner social app under Aptos blockchain{' '}
                            <a
                              href="https://dorahacks.io/buidl/16797"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-web3-green hover:text-web3-green-light underline transition-colors"
                            >
                              Cook App
                            </a>
                          </>
                        ) : (
                          item
                        )}
                      </span>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

