import { useMemo, useState } from 'react'
import {
  Atom,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  FlaskConical,
  Flag,
  Globe2,
  Landmark,
  Leaf,
  Lightbulb,
  Map,
  Monitor,
  Newspaper,
  Rocket,
  Scale,
  ScrollText,
  Search,
  Trophy,
  Users,
} from 'lucide-react'
import { GENERAL_KNOWLEDGE_TOPICS } from '../data/topics.js'

const ICONS = {
  landmark: Landmark,
  scroll: ScrollText,
  map: Map,
  globe: Globe2,
  atom: Atom,
  rocket: Rocket,
  scale: Scale,
  newspaper: Newspaper,
  trophy: Trophy,
  monitor: Monitor,
  bot: Bot,
  users: Users,
  building: Building2,
  flag: Flag,
  flask: FlaskConical,
  leaf: Leaf,
  lightbulb: Lightbulb,
  briefcase: Briefcase,
  book: BookOpen,
  award: Award,
}

export function GeneralKnowledge({ startQuiz, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery)
  const topics = useMemo(() => GENERAL_KNOWLEDGE_TOPICS.filter((topic) => topic.name.toLowerCase().includes(query.toLowerCase()) || topic.description.toLowerCase().includes(query.toLowerCase())), [query])
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">General Knowledge</span><h1>Choose a knowledge topic</h1><p className="muted">Every category includes exactly 10 validated questions and a reliable local fallback.</p></div></div>
      <div className="search-box"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search 20 General Knowledge topics..." aria-label="Search General Knowledge topics" /></div>
      <div className="grid general-topic-grid">
        {topics.map((topic) => {
          const Icon = ICONS[topic.icon]
          return (
            <div className="card topic-card general-topic-card" key={topic.id} style={{ '--topic-accent': topic.accent }}>
              <span className="topic-icon"><Icon size={24} /></span>
              <div className="topic-card-head"><h3>{topic.name}</h3><span className={`difficulty ${topic.difficulty.toLowerCase()}`}>{topic.difficulty}</span></div>
              <p className="muted">{topic.description}</p>
              <div className="topic-meta"><span>10 questions</span><span>Local fallback</span></div>
              <button className="btn btn-primary btn-wide" onClick={() => startQuiz(topic.name)}>Start quiz</button>
            </div>
          )
        })}
      </div>
      {!topics.length && <div className="card empty-state"><Search size={32} /><h2>No topic found</h2><p className="muted">Try a broader search.</p></div>}
    </>
  )
}
