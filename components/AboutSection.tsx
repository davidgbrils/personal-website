'use client'

import { motion } from 'framer-motion'
import { Brain, Code, Lightbulb, Rocket } from 'lucide-react'

export default function AboutSection() {
  const values = [
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Passionate about creating intelligent systems that learn and adapt',
    },
    {
      icon: Code,
      title: 'Software Development',
      description: 'Building scalable and efficient applications with modern technologies',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly exploring new ideas and pushing technological boundaries',
    },
    {
      icon: Rocket,
      title: 'Future-Focused',
      description: 'Driven by curiosity about the digital future and emerging tech',
    },
  ]

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="neon-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-neon-cyan">My Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Saya adalah mahasiswa <span className="text-neon-purple font-semibold">Teknik Informatika</span> yang 
                memiliki passion mendalam dalam dunia <span className="text-neon-cyan font-semibold">kecerdasan buatan</span> dan 
                pengembangan software. Perjalanan saya dimulai dari rasa penasaran tentang bagaimana teknologi dapat 
                mengubah cara kita hidup dan bekerja.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                Setiap hari, saya mengeksplorasi berbagai teknologi modern—dari machine learning hingga web development—dengan 
                tujuan menciptakan solusi yang tidak hanya inovatif, tetapi juga memberikan dampak nyata bagi masyarakat.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Saya percaya bahwa masa depan teknologi terletak pada <span className="text-neon-cyan font-semibold">kolaborasi 
                antara kreativitas manusia dan kecerdasan buatan</span>. Melalui kombinasi ini, kita dapat menciptakan 
                sistem yang lebih cerdas, efisien, dan humanis.
              </p>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-neon-purple">Philosophy</h3>
              <blockquote className="text-gray-300 italic border-l-4 border-neon-purple pl-4">
                "Technology should amplify human potential, not replace it. My mission is to build intelligent 
                systems that enhance creativity, solve real problems, and make the world a better place."
              </blockquote>
            </div>
          </motion.div>

          {/* Right - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-hover p-6 rounded-xl card-hover"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-neon-cyan" />
                </div>
                <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
