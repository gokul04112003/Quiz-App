import { beforeEach, describe, expect, it, vi } from 'vitest'
import localQuestions from '../data/javascriptQuestions.json'
import { validateQuestionSet } from './questionValidation.js'
import { generateQuestions } from './questionGeneration.js'
import { evaluateAnswer } from './answerEvaluation.js'
import { calculateScore } from './scoreService.js'
import { createFlashcards, scheduleFlashcardReview } from './flashcardService.js'
import { loadLocalQuestionBank } from './questionFallback.js'
import { GENERAL_KNOWLEDGE_TOPICS } from '../data/topics.js'

describe('question validation', () => {
  it('accepts exactly ten valid questions', () => {
    expect(validateQuestionSet(localQuestions)).toBe(true)
  })

  it('has exactly ten valid local questions for every General Knowledge topic', () => {
    GENERAL_KNOWLEDGE_TOPICS.forEach((topic) => {
      const result = loadLocalQuestionBank(topic.name)
      expect(result.source).toBe('local')
      expect(result.questions).toHaveLength(10)
      expect(validateQuestionSet(result.questions)).toBe(true)
    })
  })

  it('marks Current Affairs fallback as offline and not current', () => {
    const result = loadLocalQuestionBank('Current Affairs')
    expect(result.isCurrent).toBe(false)
    expect(result.lastUpdated).toBeTruthy()
  })

  it('uses bundled defaults when no local topic bank is available', () => {
    const result = loadLocalQuestionBank('Unsupported Topic')
    expect(result.source).toBe('default')
    expect(result.questions).toHaveLength(10)
  })

  it('rejects malformed responses and duplicate IDs', () => {
    const malformed = structuredClone(localQuestions)
    malformed[0].options.C = ''
    expect(validateQuestionSet(malformed)).toBe(false)
    const duplicate = structuredClone(localQuestions)
    duplicate[1].id = duplicate[0].id
    expect(validateQuestionSet(duplicate)).toBe(false)
  })
})

describe('question generation fallback', () => {
  const endpoints = {
    primaryEndpoint: 'https://primary.test',
    secondaryEndpoint: 'https://secondary.test',
  }

  beforeEach(() => vi.restoreAllMocks())

  it('uses the primary provider when it returns valid questions', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ questions: localQuestions }) }))
    const result = await generateQuestions('JavaScript Fundamentals', endpoints)
    expect(result.source).toBe('primary')
    expect(result.fallback).toBe(false)
  })

  it('uses the secondary provider when primary fails', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockRejectedValueOnce(new Error('primary failed'))
      .mockResolvedValueOnce({ ok: true, json: async () => ({ questions: localQuestions }) }))
    const result = await generateQuestions('JavaScript Fundamentals', endpoints)
    expect(result.source).toBe('secondary')
  })

  it('uses local questions when both providers fail', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    const result = await generateQuestions('JavaScript Fundamentals', endpoints)
    expect(result.source).toBe('local')
    expect(result.fallback).toBe(true)
  })

  it('rejects invalid provider data before using fallback', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ questions: [{ id: 'bad' }] }) })
      .mockRejectedValueOnce(new Error('secondary failed')))
    const result = await generateQuestions('JavaScript Fundamentals', endpoints)
    expect(result.source).toBe('local')
    expect(result.fallback).toBe(true)
  })
})

describe('answer, score and flashcard services', () => {
  it('evaluates correct and incorrect answers', () => {
    expect(evaluateAnswer(localQuestions[0], 'B').isCorrect).toBe(true)
    expect(evaluateAnswer(localQuestions[0], 'A').isCorrect).toBe(false)
  })

  it('calculates a score and performance status', () => {
    const answers = Array.from({ length: 10 }, (_, index) => ({ isCorrect: index < 8 }))
    expect(calculateScore(answers)).toMatchObject({ correct: 8, incorrect: 2, accuracy: 80, status: 'Great Job' })
  })

  it('creates flashcards only from wrong answers', () => {
    const wrong = [{ question: localQuestions[0] }]
    const cards = createFlashcards(wrong)
    expect(cards).toHaveLength(1)
    expect(cards[0].answer).toBe('let')
  })

  it('schedules spaced repetition by learning status', () => {
    const now = Date.now()
    const practice = scheduleFlashcardReview(null, 'Need Practice', now)
    const almost = scheduleFlashcardReview(null, 'Almost Know', now)
    const learned = scheduleFlashcardReview({ interval: 7 }, 'Know It', now)
    expect(practice.interval).toBeLessThan(1)
    expect(almost.interval).toBe(3)
    expect(learned.interval).toBe(14)
  })
})
