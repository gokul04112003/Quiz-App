import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Edit3, RotateCcw, Trash2 } from 'lucide-react'
import { Flashcard } from './Flashcard.jsx'
import { FlashcardControls } from './FlashcardControls.jsx'
import { FlashcardProgress } from './FlashcardProgress.jsx'

export function FlashcardContainer({ cards, cardProgress, markFlashcard, onEdit, onDelete, retryWrong, resetKey }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [direction, setDirection] = useState(1)
  const [movingAway, setMovingAway] = useState(false)
  const [statusConfirm, setStatusConfirm] = useState(null)
  const [completion, setCompletion] = useState(false)
  const statusTimer = useRef(null)

  useEffect(() => {
    setIndex(0)
    setFlipped(false)
    setCompletion(false)
  }, [resetKey])

  useEffect(() => {
    if (index >= cards.length) setIndex(Math.max(0, cards.length - 1))
  }, [cards.length, index])

  useEffect(() => () => window.clearTimeout(statusTimer.current), [])

  const metrics = useMemo(() => {
    const learned = cards.filter((card) => cardProgress[card.id]?.status === 'Know It').length
    const difficult = cards.filter((card) => cardProgress[card.id]?.status === 'Need Practice').length
    const remaining = cards.filter((card) => cardProgress[card.id]?.status !== 'Know It').length
    return { learned, remaining, difficult }
  }, [cards, cardProgress])

  const activeCard = cards[index]
  const nextCards = cards.slice(index + 1, index + 3)
  const allReviewed = cards.length > 0 && cards.every((card) => cardProgress[card.id]?.status)

  const changeIndex = (next, nextDirection) => {
    if (movingAway || next < 0 || next >= cards.length) return
    setDirection(nextDirection)
    setFlipped(false)
    setIndex(next)
  }

  const navigateCard = (target) => {
    if (target === 'next') changeIndex(index + 1, 1)
    else changeIndex(index - 1, -1)
  }

  const handleStatus = (status) => {
    if (!activeCard || movingAway) return
    markFlashcard(activeCard, status)
    setStatusConfirm(status)
    setMovingAway(true)
    setDirection(1)
    window.clearTimeout(statusTimer.current)
    statusTimer.current = window.setTimeout(() => {
      setMovingAway(false)
      setFlipped(false)
      if (index < cards.length - 1) {
        setIndex((current) => current + 1)
      } else {
        setCompletion(true)
      }
      window.setTimeout(() => setStatusConfirm(null), 520)
    }, 340)
  }

  useEffect(() => {
    if (allReviewed) setCompletion(true)
  }, [allReviewed])

  if (!activeCard) return null

  return (
    <div className="flashcard-stage">
      <FlashcardProgress index={index} total={cards.length} metrics={metrics} completion={completion} />
      <div className="flashcard-stack-viewport">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          {nextCards.map((card, stackIndex) => (
            <motion.div
              key={card.id}
              className="flashcard-stack-card"
              aria-hidden="true"
              initial={{ opacity: 0, scale: .84, y: 36 }}
              animate={{ opacity: stackIndex === 0 ? .52 : .28, scale: stackIndex === 0 ? .94 : .88, y: (stackIndex + 1) * 14 }}
              exit={{ opacity: 0, scale: .82, y: 42 }}
              transition={{ duration: .35 }}
              style={{ zIndex: 2 - stackIndex }}
            >
              <span>{card.topic}</span><strong>{card.question}</strong>
            </motion.div>
          ))}
          <Flashcard
            key={activeCard.id}
            card={activeCard}
            flipped={flipped}
            direction={direction}
            movingAway={movingAway}
            onFlip={() => setFlipped((current) => !current)}
            onNavigate={navigateCard}
          />
        </AnimatePresence>
      </div>
      <FlashcardControls index={index} total={cards.length} onNavigate={navigateCard} onStatus={handleStatus} statusConfirm={statusConfirm} />
      {activeCard.custom && (
        <div className="custom-card-actions">
          <button className="btn btn-secondary" onClick={() => onEdit(activeCard)}><Edit3 size={17} /> Edit card</button>
          <button className="btn btn-danger" onClick={() => onDelete(activeCard.id)}><Trash2 size={17} /> Delete card</button>
        </div>
      )}
      {retryWrong && <div className="retry-row"><button className="btn btn-ghost" onClick={retryWrong}><RotateCcw size={17} /> Retry wrong questions</button></div>}
    </div>
  )
}
