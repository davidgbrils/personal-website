'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)

  const skills = [
    { name: 'Python', level: 90, category: 'Languages' },
    { name: 'JavaScript/TypeScript', level: 85, category: 'Languages' },
    { name: 'React & Next.js', level: 88, category: 'Frontend' },
    { name: 'Node.js & Express', level: 82, category: 'Backend' },
    { name: 'Machine Learning', level: 85, category: 'AI/ML' },
    { name: 'Deep Learning', level: 80, category: 'AI/ML' },
    { name: 'Data Science', level: 83, category: 'AI/ML' },
    { name: 'Prompt Engineering', level: 92, category: 'AI/ML' },
    { name: 'TailwindCSS', level: 90, category: 'Frontend' },
    { name: 'PostgreSQL & MongoDB', level: 78, category: 'Database' },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('skills')
    if (element) observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [])

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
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
            Technical <span className="neon-text-purple">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            AI Learning Visualization - Watch my skills train like a neural network
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="glass p-6 rounded-xl"
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-lg font-bold">{skill.name}</h3>
                  <p className="text-xs text-gray-500 font-mono">{skill.category}</p>
                </div>
                <span className="text-neon-cyan font-mono font-bold">{skill.level}%</span>
              </div>
              
              <div className="relative h-3 bg-cyber-gray rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full"
                  style={{
                    boxShadow: '0 0 10px rgba(0, 255, 247, 0.5)',
                  }}
                />
                {/* Animated pulse effect */}
                <motion.div
                  initial={{ left: 0 }}
                  animate={isVisible ? { left: `${skill.level}%` } : { left: 0 }}
                  transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
                  className="absolute top-0 w-2 h-full bg-white rounded-full"
                  style={{
                    boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)',
                    transform: 'translateX(-50%)',
                  }}
                />
              </div>

              {/* Training indicator */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(Math.floor(skill.level / 20))].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: index * 0.1 + i * 0.1 }}
                      className="w-2 h-2 bg-neon-cyan rounded-full"
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-500 font-mono">
                  {isVisible && 'Training complete'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="glass p-8 rounded-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-neon-cyan">Continuous Learning</h3>
            <p className="text-gray-300 leading-relaxed">
              Seperti model AI yang terus belajar dari data, saya juga terus mengasah kemampuan melalui 
              proyek-proyek nyata, kursus online, dan eksplorasi teknologi terbaru. Setiap hari adalah 
              kesempatan untuk meningkatkan akurasi dan performa.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
