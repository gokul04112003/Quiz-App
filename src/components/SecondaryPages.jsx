import { BrainCircuit, CheckCircle2, History, Moon, RotateCcw, Settings as SettingsIcon, Sun, Target, Trash2, Trophy } from 'lucide-react'

export function WrongAnswers({ wrongAnswers, navigate, retryWrong }) {
  if (!wrongAnswers.length) return <div className="card empty-state"><CheckCircle2 size={34} /><h2>No wrong answers</h2><p className="muted">Complete a quiz to build your revision collection.</p><button className="btn btn-primary" onClick={() => navigate('topics')}>Choose a quiz</button></div>
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">Revision collection</span><h1>Wrong answers</h1><p className="muted">Review every missed concept and explanation.</p></div><button className="btn btn-primary" onClick={retryWrong}><RotateCcw size={18} /> Retry wrong questions</button></div>
      <div className="review-list">{wrongAnswers.map((question, index) => <div className="card review-row" key={question.id}><span className="question-number">{index + 1}</span><div><strong>{question.question}</strong><p className="muted">Correct answer: {question.options[question.correctAnswer]} · {question.explanation}</p></div><span className="badge">{question.topic || question.concept || 'Concept'}</span></div>)}</div>
    </>
  )
}

export function HistoryView({ history, navigate }) {
  if (!history.length) return <div className="card empty-state"><History size={34} /><h2>No quiz history</h2><p className="muted">Your completed quizzes will appear here.</p><button className="btn btn-primary" onClick={() => navigate('topics')}>Start a quiz</button></div>
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">My quizzes</span><h1>Quiz history</h1><p className="muted">Track every attempt and watch your accuracy grow.</p></div></div>
      <div className="review-list">{history.map((item) => <div className="card review-row" key={item.id}><span className="activity-dot"><Trophy size={19} /></span><div><strong>{item.topic}</strong><p className="muted">{new Date(item.date).toLocaleString()} · {item.status}</p></div><span className="badge success">{item.correct}/{item.total} · {item.accuracy}%</span></div>)}</div>
    </>
  )
}

export function LearningProgress({ history, cards, cardProgress }) {
  const learned = cards.filter((card) => cardProgress[card.id]?.status === 'Know It').length
  const practice = cards.filter((card) => cardProgress[card.id]?.status === 'Need Practice').length
  const average = history.length ? Math.round(history.reduce((sum, item) => sum + item.accuracy, 0) / history.length) : 0
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">Learning progress</span><h1>Your growth overview</h1><p className="muted">Quiz performance and flashcard mastery in one place.</p></div></div>
      <div className="grid grid-4"><ProgressMetric icon={Trophy} value={history.length} label="Quizzes" /><ProgressMetric icon={Target} value={`${average}%`} label="Average accuracy" /><ProgressMetric icon={BrainCircuit} value={learned} label="Cards learned" /><ProgressMetric icon={RotateCcw} value={practice} label="Need practice" /></div>
      <div className="grid grid-2 progress-grid">
        <div className="card"><h2>Quiz accuracy trend</h2><p className="muted">Your latest attempts</p><div className="progress-chart">{history.slice(0, 10).reverse().map((item) => <div key={item.id}><span style={{ height: `${Math.max(10, item.accuracy)}%` }} /><small>{item.accuracy}%</small></div>)}</div></div>
        <div className="card"><h2>Flashcard mastery</h2><p className="muted">Learned cards vs. total collection</p><div className="mastery-ring" style={{ '--mastery': `${cards.length ? (learned / cards.length) * 100 : 0}%` }}><span>{cards.length ? Math.round((learned / cards.length) * 100) : 0}%</span></div></div>
      </div>
    </>
  )
}

function ProgressMetric({ icon: Icon, value, label }) {
  return <div className="card stat-card"><span className="stat-icon"><Icon size={23} /></span><div><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div></div>
}

export function Settings({ theme, setTheme, resetData }) {
  return (
    <>
      <div className="page-head"><div><span className="eyebrow">Settings</span><h1>Personalize SmartQuiz AI</h1><p className="muted">Control your theme and local learning data.</p></div></div>
      <div className="grid grid-2">
        <div className="card settings-card"><span className="stat-icon">{theme === 'light' ? <Sun size={24} /> : <Moon size={24} />}</span><h2>Appearance</h2><p className="muted">Switch between premium light and dark themes.</p><button className="btn btn-primary" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />} Use {theme === 'light' ? 'dark' : 'light'} theme</button></div>
        <div className="card settings-card danger-card"><span className="stat-icon"><Trash2 size={24} /></span><h2>Reset learning data</h2><p className="muted">Clear quiz history, wrong answers, custom cards and review progress.</p><button className="btn btn-danger" onClick={() => { if (window.confirm('Reset all SmartQuiz AI learning data?')) resetData() }}><Trash2 size={18} /> Reset all data</button></div>
      </div>
      <div className="card settings-note"><SettingsIcon size={22} /><div><strong>Local-first learning</strong><p className="muted">Your progress is stored in this browser. No account or database is required.</p></div></div>
    </>
  )
}
