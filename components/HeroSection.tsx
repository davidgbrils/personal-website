'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, Twitter } from 'lucide-react'

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      {/* Scan Line Effect */}
      <div className="scan-line absolute inset-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="px-4 py-2 bg-cyber-gray/50 border border-neon-cyan/30 rounded-full text-neon-cyan text-sm font-mono">
                ⚡ AI Engineer & Software Developer
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Hi, I'm{' '}
              <span className="neon-text">David Gabriel</span>
              <br />
              <span className="neon-text-purple">Sembiring</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl text-gray-300 mb-8 font-light"
            >
              I build <span className="text-neon-cyan font-semibold">intelligent systems</span> with a{' '}
              <span className="text-neon-purple font-semibold">human touch</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0"
            >
              Exploring the boundaries between human creativity and artificial intelligence. 
              Mahasiswa Teknik Informatika yang berfokus pada pengembangan software, AI, dan eksplorasi teknologi modern.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a
                href="#projects"
                className="px-8 py-3 bg-neon-cyan text-cyber-dark rounded-lg font-semibold btn-glow relative z-10 hover:bg-neon-cyan/90 transition-colors"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-transparent border-2 border-neon-purple text-neon-purple rounded-lg font-semibold btn-glow relative z-10 hover:bg-neon-purple/10 transition-colors"
              >
                Get In Touch
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex gap-4 mt-8 justify-center lg:justify-start"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-hover rounded-lg transition-all"
              >
                <Github className="w-6 h-6 text-gray-300 hover:text-neon-cyan transition-colors" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-hover rounded-lg transition-all"
              >
                <Linkedin className="w-6 h-6 text-gray-300 hover:text-neon-cyan transition-colors" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass-hover rounded-lg transition-all"
              >
                <Twitter className="w-6 h-6 text-gray-300 hover:text-neon-cyan transition-colors" />
              </a>
              <a
                href="mailto:david@example.com"
                className="p-3 glass-hover rounded-lg transition-all"
              >
                <Mail className="w-6 h-6 text-gray-300 hover:text-neon-cyan transition-colors" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Content - AI Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative">
              {/* Animated Rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-72 h-72 sm:w-96 sm:h-96 border-2 border-neon-cyan/20 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] border-2 border-neon-purple/20 rounded-full"
                />
              </div>

              {/* Avatar Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 glass rounded-full flex items-center justify-center pulse-ring">
                <div className="w-56 h-56 sm:w-72 sm:h-72 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 rounded-full flex items-center justify-center">
                  <div className="text-8xl sm:text-9xl">🤖</div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-4 py-2 glass rounded-lg"
              >
                <span className="text-neon-cyan font-mono text-sm">AI</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 px-4 py-2 glass rounded-lg"
              >
                <span className="text-neon-purple font-mono text-sm">ML</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors"
        >
          <span className="text-sm font-mono">Scroll Down</span>
          <ChevronDown className="w-6 h-6" />
        </motion.a>
      </motion.div>
    </section>
  )
}
