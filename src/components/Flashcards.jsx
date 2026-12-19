import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BrainCircuit,
  Layers3,
  Plus,
  Search,
  Shuffle,
  X,
} from 'lucide-react'
import { GENERAL_KNOWLEDGE_TOPICS } from '../data/topics.js'
import { FlashcardContainer } from './flashcards/FlashcardContainer.jsx'

export function Flashcards({ cards, cardProgress, markFlashcard, saveCustomCard, deleteCustomCard, navigate, retryWrong }) {
  const [query, setQuery] = useState('')
  const [topicFilter, setTopicFilter] = useState('All')
  const [difficultyFilter, setDifficultyFilter] = useState('All')
  const [shuffleOrder, setShuffleOrder] = useState([])
  const [modal, setModal] = useState(null)
  const [resetKey, setResetKey] = useState(0)

  const uniqueCards = useMemo(() => Array.from(new Map(cards.map((card) => [card.id, card])).values()), [cards])

  const filtered = useMemo(() => {
    const result = uniqueCards.filter((card) => {
      const matchesQuery = `${card.question} ${card.answer} ${card.explanation}`.toLowerCase().includes(query.toLowerCase())
      const matchesTopic = topicFilter === 'All' || card.topic === topicFilter
      const matchesDifficulty = difficultyFilter === 'All' || card.difficulty === difficultyFilter
      return matchesQuery && matchesTopic && matchesDifficulty
    })
    if (!shuffleOrder.length) return result
    return [...result].sort((a, b) => shuffleOrder.indexOf(a.id) - shuffleOrder.indexOf(b.id))
  }, [uniqueCards, query, topicFilter, difficultyFilter, shuffleOrder])

  const metrics = useMemo(() => {
    const learned = uniqueCards.filter((card) => cardProgress[card.id]?.status === 'Know It').length
    const difficult = uniqueCards.filter((card) => cardProgress[card.id]?.status === 'Need Practice').length
    return {
      total: uniqueCards.length,
      learned,
      review: uniqueCards.filter((card) => cardProgress[card.id]?.status !== 'Know It').length,
      difficult,
      percentage: uniqueCards.length ? Math.round((learned / uniqueCards.length) * 100) : 0,
    }
  }, [uniqueCards, cardProgress])

  const topicCounts = useMemo(() => uniqueCards.reduce((acc, card) => ({ ...acc, [card.topic]: (acc[card.topic] || 0) + 1 }), {}), [uniqueCards])
  const topics = [...new Set(uniqueCards.map((card) => card.topic))]

  const shuffle = () => {
    setShuffleOrder([...filtered].sort(() => Math.random() - .5).map((item) => item.id))
    setResetKey((value) => value + 1)
  }

  const saveCard = (data) => {
    saveCustomCard(data)
    setModal(null)
  }

  if (!cards.length) {
    return (
      <>
        <div className="card empty-state"><div className="empty-icon"><BrainCircuit size={34} /></div><h2>Perfect score!</h2><p className="muted">You answered every question correctly. Create a custom card anytime to start your own collection.</p><button className="btn btn-primary" onClick={() => setModal({ mode: 'create' })}><Plus size={18} /> Create flashcard</button></div>
        <AnimatePresence>{modal && <CustomCardModal modal={modal} onClose={() => setModal(null)} onSave={saveCard} />}</AnimatePresence>
      </>
    )
  }

  return (
    <>
      <div className="page-head"><div><span className="eyebrow">Smart flashcards</span><h1>Learning deck</h1><p className="muted">Search, organize and review cards with spaced repetition.</p></div><button className="btn btn-primary" onClick={() => setModal({ mode: 'create' })}><Plus size={18} /> New flashcard</button></div>
      <div className="grid flashcard-metrics">
        <Metric label="Total Flashcards" value={metrics.total} />
        <Metric label="Learned Cards" value={metrics.learned} />
        <Metric label="Cards to Review" value={metrics.review} />
        <Metric label="Difficult Cards" value={metrics.difficult} />
        <Metric label="Learning Progress" value={`${metrics.percentage}%`} />
      </div>
      <div className="card collection-card"><div className="card-title-row"><div><h2>Topic collection</h2><p className="muted">Cards organized by topic</p></div><Layers3 size={22} /></div><div className="topic-counts">{Object.entries(topicCounts).map(([topic, count]) => <button key={topic} onClick={() => { setTopicFilter(topic); setResetKey((value) => value + 1) }}><span>{topic}</span><strong>{count}</strong></button>)}</div></div>
      <div className="flashcard-toolbar">
        <label className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flashcards..." /></label>
        <select value={topicFilter} onChange={(event) => { setTopicFilter(event.target.value); setResetKey((value) => value + 1) }} aria-label="Filter by topic"><option>All</option>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select>
        <select value={difficultyFilter} onChange={(event) => { setDifficultyFilter(event.target.value); setResetKey((value) => value + 1) }} aria-label="Filter by difficulty"><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select>
        <button className="btn btn-secondary" onClick={shuffle}><Shuffle size={18} /> Shuffle</button>
      </div>
      {!filtered.length ? <div className="card empty-state"><Search size={30} /><h2>No matching cards</h2><p className="muted">Clear the filters or create a new card.</p></div> : (
        <FlashcardContainer
          cards={filtered}
          cardProgress={cardProgress}
          markFlashcard={markFlashcard}
          onEdit={(card) => setModal({ mode: 'edit', card })}
          onDelete={(id) => { deleteCustomCard(id); setResetKey((value) => value + 1) }}
          retryWrong={retryWrong}
          resetKey={resetKey}
        />
      )}
      <AnimatePresence>{modal && <CustomCardModal modal={modal} onClose={() => setModal(null)} onSave={saveCard} />}</AnimatePresence>
    </>
  )
}

function Metric({ label, value }) {
  return <div className="card metric-card"><span>{label}</span><strong>{value}</strong></div>
}

function CustomCardModal({ modal, onClose, onSave }) {
  const card = modal.card || {}
  const [form, setForm] = useState({
    id: card.id,
    question: card.question || '',
    answer: card.answer || '',
    explanation: card.explanation || '',
    topic: card.topic || 'JavaScript Fundamentals',
    difficulty: card.difficulty || 'Medium',
  })
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event) => {
    event.preventDefault()
    if (!form.question.trim() || !form.answer.trim() || !form.explanation.trim()) return
    onSave(form)
  }
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.form className="modal flashcard-modal" onSubmit={submit} initial={{ scale: .94, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .94, y: 12 }}>
        <div className="modal-title"><div><span className="eyebrow">{modal.mode === 'edit' ? 'Edit card' : 'Create card'}</span><h2>{modal.mode === 'edit' ? 'Update your flashcard' : 'Add a custom flashcard'}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X size={18} /></button></div>
        <label>Question<textarea required value={form.question} onChange={(event) => update('question', event.target.value)} /></label>
        <label>Correct answer<input required value={form.answer} onChange={(event) => update('answer', event.target.value)} /></label>
        <label>Explanation<textarea required value={form.explanation} onChange={(event) => update('explanation', event.target.value)} /></label>
        <div className="modal-form-grid"><label>Topic<select value={form.topic} onChange={(event) => update('topic', event.target.value)}><option>JavaScript Fundamentals</option><option>General Knowledge</option>{GENERAL_KNOWLEDGE_TOPICS.map((topic) => <option key={topic.id}>{topic.name}</option>)}</select></label><label>Difficulty<select value={form.difficulty} onChange={(event) => update('difficulty', event.target.value)}><option>Easy</option><option>Medium</option><option>Hard</option></select></label></div>
        <div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">{modal.mode === 'edit' ? 'Save changes' : 'Create card'}</button></div>
      </motion.form>
    </motion.div>
  )
}
