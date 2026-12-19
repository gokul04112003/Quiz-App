import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, RotateCcw, X, XCircle } from 'lucide-react'

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function QuizView({ quiz, loading, handleAnswer, nextQuestion, navigate }) {
  const [elapsed, setElapsed] = useState(0)
  const [exitOpen, setExitOpen] = useState(false)
  useEffect(() => {
    if (!quiz || quiz.completed) return undefined
    setElapsed(Math.floor((Date.now() - quiz.startedAt) / 1000))
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - quiz.startedAt) / 1000)), 1000)
    return () => clearInterval(timer)
  }, [quiz])

  if (loading || !quiz) return <div className="quiz-layout"><div className="skeleton" /></div>
  const question = quiz.questions[quiz.currentIndex]
  const currentAnswer = quiz.answers[quiz.currentIndex]
  const progress = ((quiz.currentIndex + (currentAnswer ? 1 : 0)) / quiz.questions.length) * 100
  const selected = quiz.selectedAnswer

  return (
    <div className="quiz-layout">
      <div className="quiz-top">
        <div><span className="eyebrow">{quiz.topic}</span><h2>{quiz.retry ? 'Retry wrong questions' : 'Knowledge check'}</h2></div>
        <div className="quiz-actions"><span className="timer"><Clock3 size={17} /> {formatTime(elapsed)}</span><button className="btn btn-ghost" onClick={() => setExitOpen(true)}><ArrowLeft size={17} /> Exit quiz</button></div>
      </div>
      {quiz.topic === 'Current Affairs' && (
        <div className={`source-banner ${quiz.isCurrent ? 'live' : 'offline'}`}>
          {quiz.isCurrent ? 'Live question source' : 'Offline fallback questions may not be current'} · Last updated {quiz.lastUpdated ? new Date(quiz.lastUpdated).toLocaleDateString() : 'unknown'}
        </div>
      )}
      <div className="quiz-progress-label"><span>Question {quiz.currentIndex + 1} of {quiz.questions.length}</span><span>{Math.round(progress)}% complete</span></div>
      <div className="progress"><motion.div className="progress-fill" animate={{ width: `${progress}%` }} /></div>
      <div className="card question-card">
        <div className="question-number">{quiz.currentIndex + 1}</div>
        <h2 className="question-text">{question.question}</h2>
        <div className="options">
          {Object.entries(question.options).map(([key, text]) => {
            let state = ''
            if (selected) {
              if (key === question.correctAnswer) state = 'correct'
              else if (key === selected) state = 'wrong'
            }
            return (
              <button key={key} className={`option ${state}`} disabled={Boolean(selected)} onClick={() => handleAnswer(key)}>
                <span className="option-letter">{key}</span><span>{text}</span>
                {state === 'correct' && <CheckCircle2 size={22} />}
                {state === 'wrong' && <XCircle size={22} />}
              </button>
            )
          })}
        </div>
        {currentAnswer && (
          <motion.div className={`feedback ${currentAnswer.isCorrect ? 'correct' : 'wrong'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {currentAnswer.isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
            <div><strong>{currentAnswer.isCorrect ? 'Correct Answer!' : 'Incorrect Answer!'}</strong><p>{currentAnswer.isCorrect ? question.explanation : `Correct answer: ${question.options[question.correctAnswer]}. ${question.explanation}`}</p></div>
          </motion.div>
        )}
      </div>
      <div className="quiz-footer"><button className="btn btn-primary" disabled={!selected} onClick={nextQuestion}>{quiz.currentIndex === quiz.questions.length - 1 ? 'View results' : 'Next question'} <ArrowRight size={18} /></button></div>
      <AnimatePresence>
        {exitOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal" initial={{ scale: .94, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .94, y: 12 }}>
              <span className="modal-icon"><RotateCcw size={26} /></span><h2>Exit this quiz?</h2><p className="muted">Your current answer progress is saved and can be resumed later.</p>
              <div className="modal-actions"><button className="btn btn-secondary" onClick={() => setExitOpen(false)}>Keep learning</button><button className="btn btn-danger" onClick={() => navigate('dashboard')}><X size={17} /> Exit quiz</button></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
