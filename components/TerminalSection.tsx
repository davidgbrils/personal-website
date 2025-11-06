'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Terminal as TerminalIcon } from 'lucide-react'

export default function TerminalSection() {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<Array<{ command: string; output: string[] }>>([])
  const [currentLine, setCurrentLine] = useState(0)
  const terminalRef = useRef<HTMLDivElement>(null)

  const commands: Record<string, string[]> = {
    help: [
      'Available commands:',
      '  show projects  - Display my project portfolio',
      '  about david    - Learn more about me',
      '  ai_status      - Check AI system status',
      '  skills         - View technical skills',
      '  contact        - Get contact information',
      '  clear          - Clear terminal',
    ],
    'show projects': [
      'Loading projects...',
      '',
      '📦 Project Portfolio:',
      '  1. AI Chatbot Assistant - GPT-4 powered conversational AI',
      '  2. Image Recognition System - Deep learning for object detection',
      '  3. Smart Analytics Dashboard - Real-time data visualization',
      '  4. NLP Sentiment Analyzer - Advanced sentiment analysis',
      '  5. AI Code Generator - Intelligent code generation tool',
      '  6. Recommendation Engine - Personalized recommendation system',
      '',
      'Tip: Scroll to Projects section for detailed insights',
    ],
    'about david': [
      'Initializing profile...',
      '',
      '👨‍💻 David Gabriel Sembiring',
      '📚 Mahasiswa Teknik Informatika',
      '🎯 Focus: AI, Machine Learning, Software Development',
      '💡 Philosophy: Building intelligent systems with human touch',
      '🌟 Passion: Exploring boundaries of AI and human creativity',
      '',
      'Status: Always learning, always building',
    ],
    ai_status: [
      'Running diagnostics...',
      '',
      '🤖 AI System Status:',
      '  Neural Network: ████████████ 100% ACTIVE',
      '  Learning Rate: ████████░░░░ 85% OPTIMAL',
      '  Creativity Engine: ███████████░ 92% ONLINE',
      '  Problem Solving: ████████████ 98% READY',
      '',
      '✅ All systems operational',
      '⚡ Ready to innovate',
    ],
    skills: [
      'Loading skill matrix...',
      '',
      '💻 Technical Skills:',
      '  Languages: Python, JavaScript/TypeScript',
      '  Frontend: React, Next.js, TailwindCSS',
      '  Backend: Node.js, Express, FastAPI',
      '  AI/ML: TensorFlow, PyTorch, Scikit-learn',
      '  Database: PostgreSQL, MongoDB, Redis',
      '  Tools: Git, Docker, AWS',
      '',
      'Continuous learning mode: ENABLED',
    ],
    contact: [
      'Fetching contact information...',
      '',
      '📧 Contact David:',
      '  Email: david.gabriel@example.com',
      '  GitHub: github.com/davidgabriel',
      '  LinkedIn: linkedin.com/in/davidgabriel',
      '  Twitter: @davidgabriel_ai',
      '',
      'Open for collaboration and opportunities!',
    ],
  }

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    
    if (trimmedCmd === 'clear') {
      setHistory([])
      return
    }

    let output: string[]
    if (trimmedCmd === '') {
      output = []
    } else if (commands[trimmedCmd]) {
      output = commands[trimmedCmd]
    } else {
      output = [
        `Command not found: ${cmd}`,
        'Type "help" for available commands',
      ]
    }

    setHistory([...history, { command: cmd, output }])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      handleCommand(input)
      setInput('')
    }
  }

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Live <span className="neon-text-purple">Terminal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interactive CLI - Type "help" to see available commands
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="terminal rounded-xl overflow-hidden">
            {/* Terminal Header */}
            <div className="bg-cyber-gray px-4 py-3 flex items-center justify-between border-b border-neon-cyan/30">
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-5 h-5 text-neon-cyan" />
                <span className="font-mono text-sm text-neon-cyan">david@ai-lab:~$</span>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>

            {/* Terminal Body */}
            <div
              ref={terminalRef}
              className="p-6 h-96 overflow-y-auto font-mono text-sm"
            >
              {/* Welcome Message */}
              <div className="mb-4 text-gray-400">
                <p>Welcome to David's AI Terminal v1.0</p>
                <p>Type "help" for available commands</p>
                <p className="text-neon-cyan mt-2">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
              </div>

              {/* Command History */}
              {history.map((item, index) => (
                <div key={index} className="mb-4">
                  <div className="flex items-center gap-2 text-neon-cyan">
                    <span>❯</span>
                    <span>{item.command}</span>
                  </div>
                  {item.output.map((line, lineIndex) => (
                    <motion.div
                      key={lineIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: lineIndex * 0.05 }}
                      className="text-gray-300 ml-4"
                    >
                      {line}
                    </motion.div>
                  ))}
                </div>
              ))}

              {/* Input Line */}
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <span className="text-neon-cyan">❯</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-gray-300"
                  placeholder="Type a command..."
                  autoFocus
                />
              </form>
            </div>
          </div>

          {/* Quick Commands */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {Object.keys(commands).map((cmd) => (
              <button
                key={cmd}
                onClick={() => {
                  setInput(cmd)
                  handleCommand(cmd)
                  setInput('')
                }}
                className="px-4 py-2 glass-hover rounded-lg text-sm font-mono text-gray-300 hover:text-neon-cyan transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
