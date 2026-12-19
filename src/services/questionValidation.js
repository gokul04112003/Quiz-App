export const REQUIRED_OPTION_KEYS = ['A', 'B', 'C', 'D']

export function validateQuestion(question, seenIds = new Set()) {
  if (!question || typeof question !== 'object') return false
  if (typeof question.id !== 'string' || !question.id.trim()) return false
  if (seenIds.has(question.id)) return false
  if (typeof question.question !== 'string' || !question.question.trim()) return false
  if (!question.options || typeof question.options !== 'object') return false
  const keys = Object.keys(question.options).sort()
  if (keys.length !== 4 || keys.some((key, index) => key !== REQUIRED_OPTION_KEYS[index])) return false
  if (REQUIRED_OPTION_KEYS.some((key) => typeof question.options[key] !== 'string' || !question.options[key].trim())) return false
  if (!REQUIRED_OPTION_KEYS.includes(question.correctAnswer)) return false
  if (typeof question.explanation !== 'string' || !question.explanation.trim()) return false
  seenIds.add(question.id)
  return true
}

export function validateQuestionSet(rawQuestions, expectedCount = 10) {
  if (!Array.isArray(rawQuestions) || rawQuestions.length !== expectedCount) return false
  const seenIds = new Set()
  return rawQuestions.every((question) => validateQuestion(question, seenIds))
}
