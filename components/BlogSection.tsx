'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: 'The Future of AI in Software Development',
      excerpt: 'Exploring how artificial intelligence is revolutionizing the way we write, test, and deploy code.',
      date: '2024-01-15',
      readTime: '5 min',
      category: 'AI & Development',
      icon: '🤖',
    },
    {
      id: 2,
      title: 'Building Intelligent Systems: Lessons Learned',
      excerpt: 'Key insights from developing AI-powered applications and the challenges of human-AI collaboration.',
      date: '2024-01-10',
      readTime: '7 min',
      category: 'Machine Learning',
      icon: '🧠',
    },
    {
      id: 3,
      title: 'Prompt Engineering: The Art of AI Communication',
      excerpt: 'Mastering the skill of crafting effective prompts to unlock the full potential of large language models.',
      date: '2024-01-05',
      readTime: '6 min',
      category: 'AI Engineering',
      icon: '💡',
    },
  ]

  return (
    <section id="blog" className="py-20 relative overflow-hidden">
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
            Neuron <span className="neon-text">Logs</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Thoughts, experiments, and insights from the intersection of AI and technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-hover p-6 rounded-xl card-hover group cursor-pointer"
            >
              <div className="text-5xl mb-4">{blog.icon}</div>
              
              <div className="mb-3">
                <span className="px-3 py-1 bg-cyber-gray/50 border border-neon-purple/20 rounded-full text-xs text-neon-purple">
                  {blog.category}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-neon-cyan transition-colors">
                {blog.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                {blog.excerpt}
              </p>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(blog.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {blog.readTime}
                  </span>
                </div>
              </div>

              <button className="flex items-center gap-2 text-neon-cyan text-sm font-semibold group-hover:gap-3 transition-all">
                Read More
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-transparent border-2 border-neon-purple text-neon-purple rounded-lg font-semibold btn-glow relative z-10 hover:bg-neon-purple/10 transition-colors">
            View All Posts
          </button>
        </motion.div>
      </div>
    </section>
  )
}
