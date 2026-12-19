export function createFlashcards(wrongAnswers) {
  return wrongAnswers.map((answer) => {
    const question = answer && typeof answer.question === 'object' ? answer.question : answer
    return {
      id: question.id,
      question: question.question,
      answer: question.options[question.correctAnswer],
      explanation: question.explanation,
      concept: question.concept || 'Core concept',
      example: question.example || 'Review the explanation and try a similar example.',
      topic: question.topic || 'JavaScript Fundamentals',
      difficulty: question.difficulty || 'Medium',
      custom: false,
    }
  })
}

export function createCustomCard({ question, answer, explanation, topic, difficulty }) {
  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    question: question.trim(),
    answer: answer.trim(),
    explanation: explanation.trim(),
    topic,
    difficulty,
    concept: topic,
    example: 'Create a short example to strengthen recall.',
    custom: true,
  }
}

export function scheduleFlashcardReview(current, status, now = Date.now()) {
  const previous = current || {}
  const nextInterval = status === 'Need Practice'
    ? 1 / 24
    : status === 'Almost Know'
      ? 3
      : Math.max(7, (previous.interval || 0) * 2)
  const entry = { status, date: new Date(now).toISOString(), interval: nextInterval }
  return {
    status,
    interval: nextInterval,
    reviewAt: now + nextInterval * 24 * 60 * 60 * 1000,
    history: [...(previous.history || []), entry].slice(-30),
  }
}

export function getFlashcardMetrics(cards, progress) {
  const learned = cards.filter((card) => progress[card.id]?.status === 'Know It').length
  const difficult = cards.filter((card) => progress[card.id]?.status === 'Need Practice').length
  const review = cards.filter((card) => progress[card.id]?.status !== 'Know It').length
  return {
    total: cards.length,
    learned,
    review,
    difficult,
    percentage: cards.length ? Math.round((learned / cards.length) * 100) : 0,
  }
}
