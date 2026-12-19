export function calculateScore(answers) {
  const correct = answers.filter((answer) => answer.isCorrect).length
  const total = answers.length
  const incorrect = total - correct
  const accuracy = total ? Math.round((correct / total) * 100) : 0
  const status = accuracy >= 90 ? 'Excellent' : accuracy >= 70 ? 'Great Job' : accuracy >= 50 ? 'Good Effort' : 'Keep Practicing'
  return { correct, incorrect, total, accuracy, status }
}
