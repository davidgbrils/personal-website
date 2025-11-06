# David Gabriel Sembiring - Personal Portfolio

A futuristic, cyberpunk-themed personal portfolio website showcasing AI and software development projects.

## 🚀 Features

- **Futuristic Design**: Cyberpunk aesthetic with neon accents and glassmorphism effects
- **Interactive Components**:
  - Particle background animation
  - AI-powered chatbot assistant
  - Live coding terminal
  - Animated skill bars
  - Project showcase with detailed insights
- **Responsive Design**: Fully responsive across all devices
- **Modern Tech Stack**: Built with Next.js 14, React, TypeScript, and TailwindCSS
- **Smooth Animations**: Powered by Framer Motion
- **API Integration**: Custom inspiration API endpoint

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: TailwindCSS, Custom CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **3D Graphics**: React Three Fiber (optional)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Personal_Web_Keren
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
Personal_Web_Keren/
├── app/
│   ├── api/
│   │   └── inspiration/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutSection.tsx
│   ├── BlogSection.tsx
│   ├── ChatBot.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── Navbar.tsx
│   ├── ParticleBackground.tsx
│   ├── ProjectsSection.tsx
│   ├── SkillsSection.tsx
│   └── TerminalSection.tsx
├── lib/
│   └── utils.ts
├── public/
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.ts`:
```typescript
colors: {
  'cyber-dark': '#0f0f1f',
  'neon-cyan': '#00fff7',
  'neon-purple': '#a259ff',
  // Add more colors...
}
```

### Content
Update personal information in the component files:
- `HeroSection.tsx` - Main hero content
- `AboutSection.tsx` - About me information
- `ProjectsSection.tsx` - Project portfolio
- `ContactSection.tsx` - Contact details

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project to Vercel
3. Deploy with one click

### Manual Build
```bash
npm run build
npm start
```

## 📝 API Endpoints

### GET /api/inspiration
Returns a random inspirational quote about technology and AI.

**Response:**
```json
{
  "message": "AI is not about replacing humans...",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "author": "David Gabriel Sembiring"
}
```

## 🎯 Features Breakdown

### 1. Hero Section
- Animated greeting and tagline
- AI avatar with rotating rings
- Social media links
- Smooth scroll indicator

### 2. About Section
- Personal story and philosophy
- Core values grid
- Interactive cards with hover effects

### 3. Skills Section
- AI-style training visualization
- Animated progress bars
- Categorized skills display

### 4. Projects Section
- Project cards with tags
- Detailed modal with Problem → Approach → Solution → Result
- Links to GitHub and live demos

### 5. Terminal Section
- Interactive CLI interface
- Custom commands (help, show projects, about david, etc.)
- Real-time command execution

### 6. AI Chatbot
- Floating chat button
- Context-aware responses
- Smooth animations
- Message history

### 7. Blog Section
- "Neuron Logs" - thought journal
- Article cards with metadata
- Category tags

### 8. Contact Section
- Contact form
- Social media links
- Availability status

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

© 2024 David Gabriel Sembiring. All rights reserved.

## 🤝 Contributing

This is a personal portfolio project. Feel free to fork and customize for your own use!

## 📧 Contact

- Email: david.gabriel@example.com
- GitHub: [github.com/davidgabriel](https://github.com)
- LinkedIn: [linkedin.com/in/davidgabriel](https://linkedin.com)

---

**Designed by David Gabriel Sembiring | Powered by AI ❤️**
