'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Twitter, Send } from 'lucide-react'

const socialLinks = [
  { icon: Mail, label: 'Email', href: 'mailto:norman1997.an@gmail.com', color: 'text-web3-green' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/ang-norman-4b9593aa/', color: 'text-web3-green-light' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/ogdev97', color: 'text-web3-green-dark' },
  { icon: Twitter, label: 'Twitter', href: 'https://x.com/seraphcooked', color: 'text-web3-green' },
]

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Let's collaborate on building the next great product together
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
          {/* Contact Form */}
          {/* <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-xl p-6 sm:p-8 web3-glow"
          >
            <h3 className="text-2xl font-semibold mb-6 text-white">Send a Message</h3>
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-web3-dark border border-web3-green/30 text-white placeholder-gray-500 focus:outline-none focus:border-web3-green transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-web3-dark border border-web3-green/30 text-white placeholder-gray-500 focus:outline-none focus:border-web3-green transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-web3-dark border border-web3-green/30 text-white placeholder-gray-500 focus:outline-none focus:border-web3-green transition-colors resize-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-web3-green to-web3-green-dark rounded-lg font-semibold text-white flex items-center justify-center gap-2 web3-glow"
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>
          </motion.div> */}

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-xl p-6 sm:p-8 web3-glow"
          >
            <h3 className="text-2xl font-semibold mb-6 text-white">Connect With Me</h3>
            <div className="space-y-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-web3-dark border border-web3-green/30 hover:border-web3-green transition-colors group"
                  >
                    <Icon className={`w-6 h-6 ${social.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-gray-300 group-hover:text-white transition-colors">{social.label}</span>
                  </motion.a>
                )
              })}
            </div>
            <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-web3-green/20 to-web3-green-dark/20 border border-web3-green/30">
              <p className="text-gray-300 text-sm sm:text-base">
                Currently available for new opportunities and exciting projects. Let's build something amazing together!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

