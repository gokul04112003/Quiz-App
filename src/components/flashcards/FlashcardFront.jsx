import { RotateCcw } from 'lucide-react'

export function FlashcardFront({ card, accent }) {
  return (
    <div className="flashcard-face flashcard-front" style={{ '--card-accent': accent }}>
      <span className="badge">{card.topic}</span>
      <h2>{card.question}</h2>
      <div className="flip-hint"><RotateCcw size={16} /> Tap or press Enter to reveal</div>
    </div>
  )
}
