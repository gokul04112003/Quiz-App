export function evaluateAnswer(question, selectedAnswer) {
  if (!question || !selectedAnswer) return { isCorrect: false, correctAnswer: null }
  const isCorrect = selectedAnswer === question.correctAnswer
  return {
    isCorrect,
    correctAnswer: question.correctAnswer,
    selectedAnswer,
    explanation: question.explanation,
  }
}
