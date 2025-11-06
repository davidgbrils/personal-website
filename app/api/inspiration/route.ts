import { NextResponse } from 'next/server'

const inspirations = [
  "The future belongs to those who believe in the beauty of their dreams.",
  "AI is not about replacing humans, it's about amplifying human potential.",
  "Every line of code is a step towards building tomorrow.",
  "Innovation distinguishes between a leader and a follower.",
  "The best way to predict the future is to invent it.",
  "Technology is best when it brings people together.",
  "The only way to do great work is to love what you do.",
  "Artificial intelligence is the new electricity.",
  "Code is poetry written in logic.",
  "Dream big, start small, but most of all, start.",
  "The intersection of AI and creativity is where magic happens.",
  "Build systems that learn, adapt, and evolve.",
  "Your limitation—it's only your imagination.",
  "Great things never come from comfort zones.",
  "The future is already here, it's just not evenly distributed yet.",
]

export async function GET() {
  const randomInspiration = inspirations[Math.floor(Math.random() * inspirations.length)]
  
  return NextResponse.json({
    message: randomInspiration,
    timestamp: new Date().toISOString(),
    author: 'David Gabriel Sembiring',
  })
}
