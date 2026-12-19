import { ArrowRight, Code2, Globe2, Zap } from 'lucide-react'

export function Topics({ navigate, startQuiz }) {
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">Explore topics</span><h1>Choose your learning path</h1><p className="muted">Start with JavaScript or explore 20 General Knowledge categories.</p></div></div>
      <div className="grid grid-2">
        <div className="card topic-card featured-topic">
          <span className="topic-icon"><Code2 size={25} /></span><span className="badge">Most popular</span><h2>JavaScript Fundamentals</h2><p className="muted">Variables, types, operators, functions, arrays, objects, DOM, promises and ES6.</p><div className="topic-meta"><span>10 questions</span><span>15 min</span></div><button className="btn btn-primary btn-wide" onClick={() => startQuiz('JavaScript Fundamentals')}>Start JavaScript quiz <ArrowRight size={18} /></button>
        </div>
        <div className="card topic-card featured-topic">
          <span className="topic-icon" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}><Globe2 size={25} /></span><span className="badge">20 categories</span><h2>General Knowledge</h2><p className="muted">History, geography, science, technology, sports, constitution and more.</p><div className="topic-meta"><span>200 local questions</span><span>10 per quiz</span></div><button className="btn btn-accent btn-wide" onClick={() => navigate('general')}>Explore General Knowledge <ArrowRight size={18} /></button>
        </div>
      </div>
      <div className="card topic-note"><Zap size={22} /><div><strong>Reliable offline learning</strong><p className="muted">Every topic has a validated local fallback so your quiz keeps working without an internet connection.</p></div></div>
    </>
  )
}
