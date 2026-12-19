import { useState } from 'react'
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Flame,
  History,
  RotateCcw,
  Search,
  Target,
  Trophy,
  Zap,
} from 'lucide-react'
import { GENERAL_KNOWLEDGE_TOPICS } from '../data/topics.js'

function calculateStreak(history) {
  if (!history.length) return 0
  const days = new Set(history.map((item) => new Date(item.date).toISOString().slice(0, 10)))
  let streak = 0
  const cursor = new Date()
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function Dashboard({ history, wrongAnswers, cards, cardProgress, navigate, startQuiz, setGeneralQuery }) {
  const [query, setQuery] = useState('')
  const average = history.length ? Math.round(history.reduce((sum, item) => sum + item.accuracy, 0) / history.length) : 0
  const streak = calculateStreak(history)
  const learned = cards.filter((card) => cardProgress[card.id]?.status === 'Know It').length
  const popular = GENERAL_KNOWLEDGE_TOPICS.slice(0, 4)
  const recommended = GENERAL_KNOWLEDGE_TOPICS.slice(4, 7)
  const searchTopics = () => {
    if (query.trim()) {
      setGeneralQuery(query)
      navigate('general')
    }
  }

  return (
    <>
      <div className="dashboard-welcome">
        <div><span className="eyebrow">Welcome back</span><h1>Good morning, learner.</h1><p>Continue building your knowledge with a focused session today.</p></div>
        <div className="streak-card"><span><Flame size={22} /></span><div><strong>{streak} day streak</strong><small>Daily learning activity</small></div></div>
      </div>

      <label className="dashboard-search"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') searchTopics() }} placeholder="Search learning topics..." aria-label="Search learning topics" /><button onClick={searchTopics}>Search</button></label>

      <div className="dashboard-section-head"><div><span className="eyebrow">Continue learning</span><h2>Pick up where you left off</h2></div></div>
      <div className="continue-card">
        <div className="continue-icon"><Zap size={30} /></div>
        <div className="continue-copy"><span className="badge">Popular topic</span><h2>JavaScript Fundamentals</h2><p>Variables, functions, arrays, objects, DOM, promises and ES6.</p><div className="continue-progress"><span><i style={{ width: '68%' }} /></span><small>68% topic progress</small></div></div>
        <button className="btn btn-primary" onClick={() => startQuiz('JavaScript Fundamentals')}>Continue <ArrowRight size={18} /></button>
      </div>

      <div className="dashboard-section-head"><div><span className="eyebrow">Popular General Knowledge</span><h2>Explore today’s top topics</h2></div><button className="btn btn-ghost" onClick={() => navigate('general')}>View all topics</button></div>
      <div className="grid topic-showcase-grid">
        {popular.map((topic) => <div className="topic-showcase-card" key={topic.id} style={{ '--topic-accent': topic.accent }}><span className="topic-showcase-icon"><BrainCircuit size={22} /></span><h3>{topic.name}</h3><p>{topic.description}</p><div><span>10 questions</span><span>{topic.difficulty}</span></div><button onClick={() => startQuiz(topic.name)}>Start quiz <ArrowRight size={15} /></button></div>)}
      </div>

      <div className="dashboard-section-head"><div><span className="eyebrow">Recommended quizzes</span><h2>Build a stronger knowledge base</h2></div></div>
      <div className="grid recommended-grid">
        {recommended.map((topic) => <div className="recommended-card" key={topic.id} style={{ '--topic-accent': topic.accent }}><div><span className="recommended-dot" /><h3>{topic.name}</h3><p>{topic.description}</p></div><button className="btn btn-secondary" onClick={() => startQuiz(topic.name)}>Start <ArrowRight size={16} /></button></div>)}
      </div>

      <div className="dashboard-section-head"><div><span className="eyebrow">Learning statistics</span><h2>Your progress at a glance</h2></div></div>
      <div className="grid grid-4 stats-grid">
        <Stat icon={Trophy} value={history.length} label="Quizzes completed" />
        <Stat icon={Target} value={`${average}%`} label="Average accuracy" />
        <Stat icon={BrainCircuit} value={cards.length} label="My flashcards" />
        <Stat icon={CheckCircle2} value={learned} label="Cards learned" />
      </div>

      <div className="dashboard-bottom-grid">
        <div className="card dashboard-history">
          <div className="card-title-row"><div><h2>Recent quiz history</h2><p>Latest learning activity</p></div><button className="btn btn-ghost" onClick={() => navigate('history')}><History size={17} /> View all</button></div>
          {history.slice(0, 4).map((item) => <div className="activity-row" key={item.id}><span className="activity-dot"><CheckCircle2 size={18} /></span><div className="activity-main"><strong>{item.topic}</strong><span>{new Date(item.date).toLocaleDateString()} · {item.accuracy}% accuracy</span></div><span className="badge success">{item.correct}/{item.total}</span></div>)}
          {!history.length && <div className="chart-empty">Complete your first quiz to see history.</div>}
        </div>
        <div className="card flashcard-reminder">
          <span className="reminder-icon"><RotateCcw size={26} /></span><h2>My Flashcards</h2><p>{wrongAnswers.length ? `${wrongAnswers.length} missed questions are waiting for review.` : 'Create a custom card or complete a quiz.'}</p><div className="reminder-progress"><span><i style={{ width: `${cards.length ? (learned / cards.length) * 100 : 0}%` }} /></span><small>{cards.length ? Math.round((learned / cards.length) * 100) : 0}% learned</small></div><button className="btn btn-primary" onClick={() => navigate('flashcards')}>Review flashcards <ArrowRight size={17} /></button>
        </div>
      </div>
    </>
  )
}

function Stat({ icon: Icon, value, label }) {
  return <div className="card stat-card"><span className="stat-icon"><Icon size={23} /></span><div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div></div>
}
