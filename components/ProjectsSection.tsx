'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, Github, X } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  image: string
  problem: string
  approach: string
  solution: string
  result: string
  github?: string
  demo?: string
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const projects: Project[] = [
    {
      id: 1,
      title: 'AI Chatbot Assistant',
      description: 'Intelligent conversational AI powered by GPT-4 with context awareness and memory',
      tags: ['Python', 'OpenAI', 'FastAPI', 'React'],
      image: '🤖',
      problem: 'Users needed a more natural and context-aware way to interact with applications',
      approach: 'Implemented GPT-4 API with custom prompt engineering and conversation memory management',
      solution: 'Built a full-stack chatbot with real-time responses, context retention, and personality customization',
      result: '95% user satisfaction rate with average response time under 2 seconds',
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      id: 2,
      title: 'Image Recognition System',
      description: 'Deep learning model for real-time object detection and classification',
      tags: ['TensorFlow', 'Python', 'OpenCV', 'Flask'],
      image: '📸',
      problem: 'Manual image classification was time-consuming and error-prone',
      approach: 'Trained a custom CNN model using transfer learning with ResNet50',
      solution: 'Deployed a web-based system with real-time image processing capabilities',
      result: '92% accuracy on test dataset with processing time of 0.3s per image',
      github: 'https://github.com',
    },
    {
      id: 3,
      title: 'Smart Analytics Dashboard',
      description: 'Real-time data visualization platform with predictive analytics',
      tags: ['Next.js', 'D3.js', 'PostgreSQL', 'Python'],
      image: '📊',
      problem: 'Business needed actionable insights from large datasets in real-time',
      approach: 'Created ETL pipeline with ML models for trend prediction and anomaly detection',
      solution: 'Interactive dashboard with customizable widgets and automated reporting',
      result: 'Reduced decision-making time by 60% and improved forecast accuracy by 35%',
      demo: 'https://demo.com',
    },
    {
      id: 4,
      title: 'NLP Sentiment Analyzer',
      description: 'Advanced sentiment analysis tool for social media and customer feedback',
      tags: ['NLP', 'BERT', 'Python', 'Docker'],
      image: '💬',
      problem: 'Companies struggled to understand customer sentiment at scale',
      approach: 'Fine-tuned BERT model on domain-specific data with multi-label classification',
      solution: 'API service that processes thousands of texts per minute with detailed sentiment breakdown',
      result: '89% accuracy with support for 5 languages and real-time processing',
      github: 'https://github.com',
    },
    {
      id: 5,
      title: 'AI Code Generator',
      description: 'Intelligent code generation tool using large language models',
      tags: ['GPT-4', 'TypeScript', 'Node.js', 'MongoDB'],
      image: '⚡',
      problem: 'Developers spent too much time writing boilerplate code',
      approach: 'Leveraged GPT-4 with custom prompts and code validation',
      solution: 'VS Code extension that generates, explains, and optimizes code',
      result: 'Increased developer productivity by 40% with 85% code acceptance rate',
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      id: 6,
      title: 'Recommendation Engine',
      description: 'Personalized recommendation system using collaborative filtering',
      tags: ['Python', 'Scikit-learn', 'Redis', 'FastAPI'],
      image: '🎯',
      problem: 'E-commerce platform had low conversion rates due to poor product discovery',
      approach: 'Implemented hybrid recommendation system combining collaborative and content-based filtering',
      solution: 'Real-time recommendation API with A/B testing capabilities',
      result: '45% increase in click-through rate and 28% boost in sales',
      github: 'https://github.com',
    },
  ]

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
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
            AI <span className="neon-text">Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Innovative projects combining artificial intelligence, machine learning, and modern web technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-hover p-6 rounded-xl card-hover cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="text-6xl mb-4">{project.image}</div>
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-cyber-gray/50 border border-neon-cyan/20 rounded-full text-xs text-neon-cyan"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button className="w-full px-4 py-2 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan rounded-lg font-semibold hover:bg-neon-cyan/20 transition-colors">
                View Insight
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-6xl mb-4">{selectedProject.image}</div>
                  <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
                  <p className="text-gray-400">{selectedProject.description}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-cyber-gray rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-cyber-gray/50 border border-neon-cyan/20 rounded-full text-sm text-neon-cyan"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold mb-2 text-neon-cyan">🎯 Problem</h4>
                  <p className="text-gray-300">{selectedProject.problem}</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-neon-purple">🔬 Approach</h4>
                  <p className="text-gray-300">{selectedProject.approach}</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-neon-cyan">💡 Solution</h4>
                  <p className="text-gray-300">{selectedProject.solution}</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-neon-purple">📈 Result</h4>
                  <p className="text-gray-300">{selectedProject.result}</p>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3 bg-transparent border-2 border-neon-cyan text-neon-cyan rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-neon-cyan/10 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    View Code
                  </a>
                )}
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3 bg-neon-cyan text-cyber-dark rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-neon-cyan/90 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
