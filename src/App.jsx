import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { Landing } from './components/Landing.jsx'
import { Sidebar, MobileNav, Topbar } from './components/Navigation.jsx'
import { Dashboard } from './components/Dashboard.jsx'
import { Topics } from './components/Topics.jsx'
import { GeneralKnowledge } from './components/GeneralKnowledge.jsx'
import { QuizView } from './components/Quiz.jsx'
import { Results } from './components/Results.jsx'
import { Flashcards } from './components/Flashcards.jsx'
import { WrongAnswers, HistoryView, LearningProgress, Settings } from './components/SecondaryPages.jsx'
import { generateQuestions } from './services/questionGeneration.js'
import { evaluateAnswer } from './services/answerEvaluation.js'
import { calculateScore } from './services/scoreService.js'
import { createCustomCard, createFlashcards, scheduleFlashcardReview } from './services/flashcardService.js'
import seedFlashcards from './data/seedFlashcards.json'

const loadStored = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const saveStored = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // The app remains usable if storage is unavailable.
  }
}

const loadInitialCustomCards = () => {
  const storedCards = loadStored('smartquiz-custom-cards', [])
  const defaultsAdded = loadStored('smartquiz-defaults-added', false)
  if (defaultsAdded) return storedCards
  const storedIds = new Set(storedCards.map((card) => card.id))
  const mergedCards = [...seedFlashcards.filter((card) => !storedIds.has(card.id)), ...storedCards]
  saveStored('smartquiz-custom-cards', mergedCards)
  saveStored('smartquiz-defaults-added', true)
  return mergedCards
}

function formatDuration(milliseconds) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function App() {
  const [page, setPage] = useState(() => {
    const storedQuiz = loadStored('smartquiz-progress', null)
    if (!storedQuiz) return 'landing'
    return storedQuiz.completed ? 'results' : 'quiz'
  })
  const [theme, setTheme] = useState(() => loadStored('smartquiz-theme', 'dark'))
  const [history, setHistory] = useState(() => loadStored('smartquiz-history', []))
  const [wrongAnswers, setWrongAnswers] = useState(() => loadStored('smartquiz-wrong', []))
  const [customCards, setCustomCards] = useState(loadInitialCustomCards)
  const [cardProgress, setCardProgress] = useState(() => loadStored('smartquiz-card-progress', {}))
  const [quiz, setQuiz] = useState(() => loadStored('smartquiz-progress', null))
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => loadStored('smartquiz-sidebar', false))
  const [generalQuery, setGeneralQuery] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    saveStored('smartquiz-theme', theme)
  }, [theme])

  useEffect(() => saveStored('smartquiz-history', history), [history])
  useEffect(() => saveStored('smartquiz-wrong', wrongAnswers), [wrongAnswers])
  useEffect(() => saveStored('smartquiz-custom-cards', customCards), [customCards])
  useEffect(() => saveStored('smartquiz-card-progress', cardProgress), [cardProgress])
  useEffect(() => saveStored('smartquiz-sidebar', sidebarCollapsed), [sidebarCollapsed])
  useEffect(() => {
    if (quiz) saveStored('smartquiz-progress', quiz)
    else {
      try {
        localStorage.removeItem('smartquiz-progress')
      } catch {
        // Storage can be unavailable in restricted browser modes.
      }
    }
  }, [quiz])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 3600)
    return () => clearTimeout(timer)
  }, [toast])

  const cards = useMemo(() => [...createFlashcards(wrongAnswers), ...customCards], [wrongAnswers, customCards])

  const navigate = (nextPage) => {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startQuiz = async (topic = 'JavaScript Fundamentals', questionsToUse = null) => {
    setLoading(true)
    setPage('quiz')
    try {
      const result = questionsToUse
        ? { questions: questionsToUse, source: 'retry', fallback: false, topic, isCurrent: true, lastUpdated: null }
        : await generateQuestions(topic)
      if (result.fallback) setToast(result.message)
      setQuiz({
        topic: result.topic || topic,
        questions: result.questions,
        currentIndex: 0,
        answers: [],
        selectedAnswer: null,
        startedAt: Date.now(),
        retry: Boolean(questionsToUse),
        source: result.source,
        isCurrent: result.isCurrent,
        lastUpdated: result.lastUpdated,
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (answerKey) => {
    if (!quiz || quiz.selectedAnswer || quiz.answers[quiz.currentIndex]) return
    const question = quiz.questions[quiz.currentIndex]
    const evaluation = evaluateAnswer(question, answerKey)
    const answer = { question, ...evaluation }
    setQuiz((current) => ({ ...current, selectedAnswer: answerKey, answers: [...current.answers, answer] }))
    setWrongAnswers((current) => {
      const withoutQuestion = current.filter((item) => item.id !== question.id)
      return evaluation.isCorrect ? withoutQuestion : [...withoutQuestion, question]
    })
  }

  const nextQuestion = () => {
    if (!quiz || !quiz.selectedAnswer) return
    if (quiz.currentIndex === quiz.questions.length - 1) {
      finishQuiz()
      return
    }
    setQuiz((current) => ({ ...current, currentIndex: current.currentIndex + 1, selectedAnswer: null }))
  }

  const finishQuiz = () => {
    const score = calculateScore(quiz.answers)
    const timeTaken = formatDuration(Date.now() - quiz.startedAt)
    const result = { id: `quiz-${Date.now()}`, topic: quiz.topic, date: new Date().toISOString(), timeTaken, ...score }
    setHistory((current) => [result, ...current].slice(0, 30))
    setQuiz((current) => ({ ...current, completed: true, score, timeTaken }))
    setPage('results')
  }

  const retryWrong = () => {
    if (!wrongAnswers.length) return
    startQuiz(wrongAnswers[0]?.topic || 'JavaScript Fundamentals', wrongAnswers)
  }

  const markFlashcard = (card, status) => {
    setCardProgress((current) => ({
      ...current,
      [card.id]: scheduleFlashcardReview(current[card.id], status),
    }))
  }

  const saveCustomCard = (data) => {
    if (data.id) {
      setCustomCards((current) => current.map((card) => card.id === data.id ? { ...card, ...data, custom: true } : card))
      return
    }
    setCustomCards((current) => [...current, createCustomCard(data)])
  }

  const deleteCustomCard = (id) => setCustomCards((current) => current.filter((card) => card.id !== id))

  const resetData = () => {
    setHistory([])
    setWrongAnswers([])
    setCustomCards([])
    setCardProgress({})
    setQuiz(null)
    setTheme('light')
    setPage('dashboard')
    saveStored('smartquiz-defaults-added', true)
    ;['smartquiz-history', 'smartquiz-wrong', 'smartquiz-custom-cards', 'smartquiz-card-progress', 'smartquiz-progress'].forEach((key) => {
      try {
        localStorage.removeItem(key)
      } catch {
        // Ignore restricted storage.
      }
    })
  }

  const appProps = {
    navigate,
    history,
    wrongAnswers,
    cards,
    cardProgress,
    quiz,
    loading,
    startQuiz,
    handleAnswer,
    nextQuestion,
    retryWrong,
    markFlashcard,
    saveCustomCard,
    deleteCustomCard,
    setGeneralQuery,
    generalQuery,
  }

  if (page === 'landing') {
    return <Landing onStart={() => navigate('dashboard')} onExplore={() => navigate('topics')} theme={theme} setTheme={setTheme} />
  }

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <Sidebar page={page} navigate={navigate} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
      <main className="main">
        <Topbar theme={theme} setTheme={setTheme} />
        <div className="content">
          <AnimatePresence mode="wait">
            <motion.div key={page} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>
              {page === 'dashboard' && <Dashboard {...appProps} />}
              {page === 'topics' && <Topics {...appProps} />}
              {page === 'general' && <GeneralKnowledge {...appProps} initialQuery={generalQuery} />}
              {page === 'quiz' && <QuizView {...appProps} />}
              {page === 'results' && <Results {...appProps} />}
              {page === 'flashcards' && <Flashcards {...appProps} />}
              {page === 'wrong' && <WrongAnswers {...appProps} />}
              {page === 'history' && <HistoryView {...appProps} />}
              {page === 'progress' && <LearningProgress {...appProps} />}
              {page === 'settings' && <Settings theme={theme} setTheme={setTheme} resetData={resetData} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <MobileNav page={page} navigate={navigate} />
      {toast && <div className="toast"><Zap size={18} /> {toast}</div>}
    </div>
  )
}

export default App
