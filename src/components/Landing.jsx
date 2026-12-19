import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Atom,
  BrainCircuit,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Code2,
  Flame,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Target,
  Trophy,
  User,
  XCircle,
  Zap,
} from 'lucide-react'

const QUIZ_PREVIEW = [
  {
    topic: 'Science & Technology',
    question: 'Which technology uses a distributed ledger?',
    options: ['Blockchain', 'Bluetooth', 'DNS', 'VPN'],
    correct: 0,
  },
  {
    topic: 'Artificial Intelligence',
    question: 'Which approach enables systems to learn from data?',
    options: ['Machine learning', 'Manual sorting', 'Data entry', 'File compression'],
    correct: 0,
  },
]

export function Landing({ onStart, onExplore, theme, setTheme }) {
  return (
    <div className="landing">
      <div className="landing-particles" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => <i key={index} style={{ '--x': `${(index * 37) % 100}%`, '--y': `${(index * 61) % 100}%`, '--d': `${(index % 5) + 3}s` }} />)}
      </div>
      <nav className="landing-nav">
        <div className="brand"><span className="brand-mark"><BrainCircuit size={22} /></span><span>SmartQuiz AI</span></div>
        <div className="landing-nav-actions">
          <button className="btn btn-ghost" onClick={onExplore}>Explore topics</button>
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </nav>
      <section className="landing-hero">
        <motion.div className="hero-copy-block" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <span className="hero-kicker"><Sparkles size={16} /> AI-powered learning platform</span>
          <h1>Learn smarter.<br /><span>Play better.</span></h1>
          <p>Quiz your way to mastery with instant feedback, automatic flashcards and focused daily progress.</p>
          <div className="hero-actions"><button className="btn btn-primary" onClick={onStart}>Start learning <ArrowRight size={18} /></button><button className="btn btn-secondary" onClick={onExplore}>Explore topics</button></div>
        </motion.div>
        <div className="phone-stage">
          <motion.div className="phone phone-left" initial={{ opacity: 0, x: -40, rotate: -8 }} animate={{ opacity: 1, x: 0, rotate: -5, y: [0, -8, 0] }} transition={{ opacity: { duration: .5 }, x: { duration: .5 }, rotate: { duration: .5 }, y: { repeat: Infinity, duration: 5, ease: 'easeInOut' } }}>
            <PhoneWelcome onStart={onStart} />
          </motion.div>
          <motion.div className="phone phone-center" initial={{ opacity: 0, y: 30, scale: .95 }} animate={{ opacity: 1, y: [0, -10, 0], scale: 1 }} transition={{ opacity: { duration: .55 }, y: { repeat: Infinity, duration: 6, ease: 'easeInOut' }, scale: { duration: .55 } }}>
            <PhoneDashboard onExplore={onExplore} onStart={onStart} />
          </motion.div>
          <motion.div className="phone phone-right" initial={{ opacity: 0, x: 40, rotate: 8 }} animate={{ opacity: 1, x: 0, rotate: 5, y: [0, -7, 0] }} transition={{ opacity: { duration: .5 }, x: { duration: .5 }, rotate: { duration: .5 }, y: { repeat: Infinity, duration: 5.5, ease: 'easeInOut' } }}>
            <PhoneQuiz />
          </motion.div>
        </div>
      </section>
      <section className="landing-proof">
        <div><strong>20+</strong><span>Knowledge topics</span></div><div><strong>200</strong><span>Local questions</span></div><div><strong>10</strong><span>Questions per quiz</span></div><div><strong>3</strong><span>Learning statuses</span></div>
      </section>
      <footer className="landing-footer"><div className="brand"><span className="brand-mark"><BrainCircuit size={22} /></span>SmartQuiz AI</div><p>Focused learning, instant feedback and memory that lasts.</p><button className="btn btn-primary" onClick={onStart}>Start learning <ArrowRight size={17} /></button></footer>
    </div>
  )
}

function PhoneWelcome({ onStart }) {
  return (
    <div className="phone-screen welcome-phone">
      <div className="phone-brand"><span className="brand-mark"><BrainCircuit size={17} /></span><strong>SmartQuiz AI</strong></div>
      <div className="phone-illustration"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><BrainCircuit size={58} /><Sparkles size={22} /></div>
      <h2>Learn Smarter.<br />Play Better.</h2>
      <p>Test your knowledge and improve every day.</p>
      <button className="btn btn-primary btn-wide" onClick={onStart}>Get Started <ArrowRight size={16} /></button>
      <div className="phone-auth"><button onClick={onStart}>Sign in</button><span>•</span><button onClick={onStart}>Sign up</button></div>
    </div>
  )
}

function PhoneDashboard({ onExplore, onStart }) {
  const categories = [
    { label: 'General Knowledge', icon: BrainCircuit, tone: 'emerald' },
    { label: 'Computer Science', icon: Code2, tone: 'cyan' },
    { label: 'Science & Technology', icon: Atom, tone: 'violet' },
    { label: 'Mathematics', icon: Calculator, tone: 'amber' },
    { label: 'AI & Machine Learning', icon: Zap, tone: 'pink' },
  ]
  return (
    <div className="phone-screen dashboard-phone">
      <div className="phone-head"><div><small>Good Morning</small><strong>Ready to learn?</strong></div><span className="phone-avatar"><User size={16} /></span></div>
      <label className="phone-search"><Search size={15} /><input placeholder="Search topics..." onKeyDown={(event) => { if (event.key === 'Enter') onExplore() }} /></label>
      <div className="phone-progress"><div><span>Daily Learning Progress</span><strong>72%</strong></div><div className="mini-progress"><i style={{ width: '72%' }} /></div></div>
      <div className="phone-section-title"><strong>Categories</strong><button onClick={onExplore}>See all</button></div>
      <div className="phone-categories">{categories.map(({ label, icon: Icon, tone }) => <button key={label} onClick={onExplore}><span className={`category-icon ${tone}`}><Icon size={15} /></span><small>{label}</small></button>)}</div>
      <div className="phone-featured"><span><Trophy size={16} /> Featured quiz</span><strong>World Geography</strong><button onClick={onStart}>Start <ChevronRight size={14} /></button></div>
      <div className="phone-activity"><div><RotateCcw size={14} /><span>Flashcard review</span></div><strong>12 cards</strong></div>
    </div>
  )
}

function PhoneQuiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const current = QUIZ_PREVIEW[index]
  const next = () => {
    setIndex((value) => (value + 1) % QUIZ_PREVIEW.length)
    setSelected(null)
  }
  return (
    <div className="phone-screen quiz-phone">
      <div className="phone-head"><div><small>{current.topic}</small><strong>Question {index + 1}/10</strong></div><span className="phone-avatar"><Target size={16} /></span></div>
      <div className="phone-progress"><div><span>Quiz progress</span><strong>{index === 0 ? '40%' : '60%'}</strong></div><div className="mini-progress"><i style={{ width: index === 0 ? '40%' : '60%' }} /></div></div>
      <h3>{current.question}</h3>
      <div className="phone-options">
        {current.options.map((option, optionIndex) => {
          const state = selected === null ? '' : optionIndex === current.correct ? 'correct' : optionIndex === selected ? 'wrong' : ''
          return <button key={option} className={state} onClick={() => selected === null && setSelected(optionIndex)}><span>{String.fromCharCode(65 + optionIndex)}</span>{option}{state === 'correct' && <CheckCircle2 size={14} />}{state === 'wrong' && <XCircle size={14} />}</button>
        })}
      </div>
      {selected !== null && <div className={`phone-feedback ${selected === current.correct ? 'correct' : 'wrong'}`}>{selected === current.correct ? 'Correct Answer!' : 'Incorrect Answer!'}</div>}
      <button className="btn btn-primary btn-wide" disabled={selected === null} onClick={next}>Next Question <ArrowRight size={15} /></button>
      <div className="phone-flashcard"><RotateCcw size={15} /><span>Wrong answers become flashcards</span></div>
    </div>
  )
}
