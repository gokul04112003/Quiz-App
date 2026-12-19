import localQuestions from '../data/javascriptQuestions.json'
import generalKnowledgeQuestions from '../data/generalKnowledgeQuestions.json'
import { GENERAL_KNOWLEDGE_TOPICS } from '../data/topics.js'
import { validateQuestionSet } from './questionValidation.js'

const DEFAULT_QUESTIONS = [
  {
    id: 'default-js1',
    question: 'Which keyword declares a block-scoped variable?',
    options: { A: 'var', B: 'let', C: 'function', D: 'return' },
    correctAnswer: 'B',
    explanation: 'let declares a block-scoped variable.',
    concept: 'Variables',
    example: 'let count = 0;',
  },
  {
    id: 'default-js2',
    question: 'Which operator checks both value and type?',
    options: { A: '=', B: '==', C: '===', D: '!=' },
    correctAnswer: 'C',
    explanation: '=== compares both value and type.',
    concept: 'Operators',
    example: "5 === '5' // false",
  },
  {
    id: 'default-js3',
    question: 'Which value is a JavaScript primitive?',
    options: { A: 'Array', B: 'Object', C: 'Boolean', D: 'Date' },
    correctAnswer: 'C',
    explanation: 'Boolean is one of JavaScript’s primitive data types.',
    concept: 'Data Types',
    example: 'const ready = true;',
  },
  {
    id: 'default-js4',
    question: 'Which syntax creates an arrow function?',
    options: { A: 'function =>', B: '(x) => x', C: 'arrow(x)', D: 'func(x)' },
    correctAnswer: 'B',
    explanation: 'Arrow functions use => after their parameters.',
    concept: 'Functions',
    example: 'const square = x => x * x;',
  },
  {
    id: 'default-js5',
    question: 'Which array method transforms every item?',
    options: { A: 'map', B: 'find', C: 'forEach', D: 'some' },
    correctAnswer: 'A',
    explanation: 'map returns a new array of transformed values.',
    concept: 'Arrays',
    example: '[1,2].map(n => n * 2)',
  },
  {
    id: 'default-js6',
    question: 'How do you access an object property?',
    options: { A: 'object->name', B: 'object.name', C: 'object::name', D: 'object:name' },
    correctAnswer: 'B',
    explanation: 'Dot notation accesses object properties.',
    concept: 'Objects',
    example: 'user.name',
  },
  {
    id: 'default-js7',
    question: 'Which method selects the first matching CSS element?',
    options: { A: 'querySelector', B: 'findElement', C: 'select', D: 'get' },
    correctAnswer: 'A',
    explanation: 'querySelector returns the first matching element.',
    concept: 'DOM Manipulation',
    example: "document.querySelector('.title')",
  },
  {
    id: 'default-js8',
    question: 'What does a Promise represent?',
    options: { A: 'A CSS rule', B: 'A future asynchronous result', C: 'A loop', D: 'A number' },
    correctAnswer: 'B',
    explanation: 'A Promise represents an eventual asynchronous result.',
    concept: 'Promises',
    example: 'fetch(url).then(...)',
  },
  {
    id: 'default-js9',
    question: 'Which keyword waits for a Promise in an async function?',
    options: { A: 'wait', B: 'await', C: 'pause', D: 'then' },
    correctAnswer: 'B',
    explanation: 'await pauses until the Promise settles.',
    concept: 'Async/Await',
    example: 'const result = await task();',
  },
  {
    id: 'default-js10',
    question: 'Which ES6 feature extracts object properties?',
    options: { A: 'Destructuring', B: 'Hoisting', C: 'Coercion', D: 'Closure' },
    correctAnswer: 'A',
    explanation: 'Destructuring extracts values into variables.',
    concept: 'ES6 Features',
    example: 'const { name } = user;',
  },
]

const topicKeyFor = (topic) => {
  if (topic === 'JavaScript Fundamentals') return 'javascript'
  const matched = GENERAL_KNOWLEDGE_TOPICS.find((item) => item.id === topic || item.name === topic)
  return matched?.id
}

export function loadLocalQuestionBank(topic = 'JavaScript Fundamentals') {
  try {
    const topicKey = topicKeyFor(topic)
    const selected = topicKey === 'javascript'
      ? localQuestions
      : generalKnowledgeQuestions[topicKey]
    if (validateQuestionSet(selected)) {
      const topicName = topicKey === 'javascript'
        ? 'JavaScript Fundamentals'
        : GENERAL_KNOWLEDGE_TOPICS.find((item) => item.id === topicKey)?.name || topic
      return {
        questions: selected.map((question) => ({ ...question, topic: topicName })),
        source: 'local',
        topic: topicName,
        isCurrent: topicKey !== 'current-affairs',
        lastUpdated: topicKey === 'current-affairs' ? '2026-12-19' : null,
      }
    }
  } catch {
    // Continue to bundled defaults.
  }
  if (validateQuestionSet(DEFAULT_QUESTIONS)) {
    return {
      questions: DEFAULT_QUESTIONS.map((question) => ({ ...question, topic: 'JavaScript Fundamentals' })),
      source: 'default',
      topic: 'JavaScript Fundamentals',
      isCurrent: true,
      lastUpdated: null,
    }
  }
  throw new Error('No valid question bank is available.')
}
