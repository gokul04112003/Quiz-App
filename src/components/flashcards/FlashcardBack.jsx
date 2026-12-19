export function FlashcardBack({ card }) {
  return (
    <div className="flashcard-face flashcard-back">
      <span className="badge">Correct answer</span>
      <h2>{card.answer}</h2>
      <p>{card.explanation}</p>
      {card.example && <p><strong>Example:</strong> {card.example}</p>}
    </div>
  )
}
