import { validateQuestionSet } from './questionValidation.js'
import { loadLocalQuestionBank } from './questionFallback.js'

async function fetchProvider(endpoint, topic) {
  if (!endpoint) throw new Error('Provider endpoint is not configured.')
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, count: 10 }),
  })
  if (!response.ok) throw new Error(`Provider returned ${response.status}.`)
  const data = await response.json()
  const questions = Array.isArray(data) ? data : data.questions
  if (!validateQuestionSet(questions)) throw new Error('Provider returned invalid questions.')
  return questions.map((question) => ({ ...question, topic }))
}

export async function generateQuestions(topic = 'JavaScript Fundamentals', endpoints = {}) {
  const primary = endpoints.primaryEndpoint || import.meta.env.VITE_PRIMARY_AI_ENDPOINT
  const secondary = endpoints.secondaryEndpoint || import.meta.env.VITE_SECONDARY_AI_ENDPOINT

  try {
    return {
      questions: await fetchProvider(primary, topic),
      source: 'primary',
      fallback: false,
      topic,
      isCurrent: topic !== 'Current Affairs',
      lastUpdated: topic === 'Current Affairs' ? new Date().toISOString() : null,
    }
  } catch (primaryError) {
    try {
      return {
        questions: await fetchProvider(secondary, topic),
        source: 'secondary',
        fallback: false,
        topic,
        isCurrent: topic !== 'Current Affairs',
        lastUpdated: topic === 'Current Affairs' ? new Date().toISOString() : null,
      }
    } catch (secondaryError) {
      const fallback = loadLocalQuestionBank(topic)
      const isCurrentAffairs = topic === 'Current Affairs'
      return {
        ...fallback,
        fallback: true,
        message: isCurrentAffairs
          ? 'Live Current Affairs unavailable — offline fallback may not be current.'
          : 'AI unavailable — loaded reliable offline questions.',
      }
    }
  }
}
