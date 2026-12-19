import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GENERAL_KNOWLEDGE_TOPICS } from '../../data/topics.js'
import { FlashcardFront } from './FlashcardFront.jsx'
import { FlashcardBack } from './FlashcardBack.jsx'

function topicAccent(topic) {
  return GENERAL_KNOWLEDGE_TOPICS.find((item) => item.name === topic)?.accent || '#10b981'
}

export function Flashcard({ card, flipped, direction, movingAway, onFlip, onNavigate }) {
  const reducedMotion = useReducedMotion()
  const swipeLocked = useRef(false)
  const accent = topicAccent(card.topic)

  const handleDragEnd = (_, info) => {
    const threshold = 55
    if (Math.abs(info.offset.x) < threshold) return
    swipeLocked.current = true
    onNavigate(info.offset.x < 0 ? 'next' : 'prev')
    window.setTimeout(() => {
      swipeLocked.current = false
    }, 180)
  }

  const handleTap = () => {
    if (!swipeLocked.current) onFlip()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onFlip()
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onNavigate('prev')
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      onNavigate('next')
    }
  }

  return (
    <motion.div
      className="flashcard-outer"
      initial={{ opacity: 0, scale: .9, y: 28, x: direction > 0 ? 60 : -60 }}
      animate={{ opacity: 1, scale: movingAway ? .92 : 1, y: movingAway ? 18 : 0, x: 0, rotateZ: movingAway ? -2 : 0 }}
      exit={{ opacity: 0, x: direction > 0 ? -180 : 180, rotateZ: direction > 0 ? -7 : 7, scale: .88 }}
      transition={{ duration: reducedMotion ? 0.01 : .42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? undefined : { scale: 1.014, rotateX: -1.4, rotateY: 1.8 }}
      style={{ transformPerspective: 1200 }}
    >
      <div className="flashcard-float">
        <motion.div
          className="flashcard"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={.22}
          dragSnapToOrigin
          onDragEnd={handleDragEnd}
          onTap={handleTap}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={`Flashcard: ${card.question}. Press Enter to flip.`}
          animate={{ rotateY: flipped ? 180 : 0, scale: flipped ? 1.012 : 1 }}
          transition={{ duration: reducedMotion ? 0.01 : .6, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <FlashcardFront card={card} accent={accent} />
          <FlashcardBack card={card} />
        </motion.div>
      </div>
    </motion.div>
  )
}
