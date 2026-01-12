'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-web3-green/20 py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm sm:text-base"
          >
            © {new Date().getFullYear()} Norman . All rights reserved.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm sm:text-base"
          >
            Built with <span className="text-web3-green">Next.js</span> & <span className="text-web3-green-light">Web3</span>
          </motion.p>
        </div>
      </div>
    </footer>
  )
}

