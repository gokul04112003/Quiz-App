import { motion } from 'framer-motion'
import { BrainCircuit, CheckCircle2, Compass, Clock3, RotateCcw, Target, Trophy, XCircle } from 'lucide-react'

export function Results({ quiz, navigate, startQuiz, wrongAnswers, retryWrong }) {
  if (!quiz?.completed) return null
  const { correct, incorrect, total, accuracy, status } = quiz.score
  const circumference = 2 * Math.PI * 68
  const offset = circumference - (accuracy / 100) * circumference
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">Quiz complete</span><h1>Your performance summary</h1><p className="muted">Every attempt makes your knowledge stronger.</p></div></div>
      <div className="card results-hero">
        <span className="badge success"><Trophy size={15} /> {status}</span>
        <div className="score-ring">
          <svg viewBox="0 0 170 170"><circle className="track" cx="85" cy="85" r="68" /><motion.circle className="value" cx="85" cy="85" r="68" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }} transition={{ duration: .9 }} /></svg>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{accuracy}%</motion.span>
        </div>
        <h2>{correct}/{total} correct answers</h2>
        <p className="muted">{status === 'Excellent' ? 'Outstanding work — you mastered this topic.' : 'Review your flashcards and try again to strengthen recall.'}</p>
        <div className="result-stats"><ResultStat label="Total" value={total} /><ResultStat label="Correct" value={correct} /><ResultStat label="Incorrect" value={incorrect} /><ResultStat label="Time" value={quiz.timeTaken || '0:00'} /></div>
      </div>
      <div className="grid grid-2 result-grid">
        <div className="card chart-card"><div className="donut" style={{ '--correct': `${accuracy}%` }}><span>{accuracy}%</span></div><div className="legend"><h3>Answer breakdown</h3><div className="legend-row"><span><CheckCircle2 size={16} /> Correct</span><strong>{correct}</strong></div><div className="legend-row"><span><XCircle size={16} /> Incorrect</span><strong>{incorrect}</strong></div></div></div>
        <div className="card topic-performance"><span className="stat-icon"><Target size={24} /></span><h3>{quiz.topic}</h3><p className="muted">Topic accuracy</p><strong className="topic-score">{accuracy}%</strong><div className="progress"><div className="progress-fill" style={{ width: `${accuracy}%` }} /></div></div>
      </div>
      <div className="card result-actions"><h3>Keep learning</h3><div className="result-action-grid"><button className="btn btn-primary" onClick={() => navigate('flashcards')}><BrainCircuit size={18} /> Review Flashcards</button><button className="btn btn-secondary" onClick={() => startQuiz(quiz.topic)}><RotateCcw size={18} /> Retry Quiz</button><button className="btn btn-secondary" onClick={() => navigate('general')}><Compass size={18} /> Explore Another Topic</button><button className="btn btn-secondary" onClick={() => navigate('wrong')}><Target size={18} /> View Wrong Answers</button></div>{wrongAnswers.length > 0 && <button className="btn btn-ghost" onClick={retryWrong}>Retry wrong questions</button>}</div>
    </>
  )
}

function ResultStat({ label, value }) {
  return <div className="result-stat"><span className="muted">{label}</span><strong>{value}</strong></div>
}
