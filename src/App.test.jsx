import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import App from './App.jsx'
import { Dashboard } from './components/Dashboard.jsx'
import localQuestions from './data/javascriptQuestions.json'

beforeEach(() => {
  localStorage.clear()
  Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })
})

afterEach(cleanup)

async function enterQuiz() {
  fireEvent.click(screen.getAllByRole('button', { name: /start learning/i })[0])
  const exploreButtons = await screen.findAllByRole('button', { name: /explore topics/i })
  fireEvent.click(exploreButtons[0])
  fireEvent.click(await screen.findByRole('button', { name: /start javascript quiz/i }))
  await screen.findByText(localQuestions[0].question)
}

describe('SmartQuiz user journey', () => {
  it('renders the dashboard with empty card progress', () => {
    render(<Dashboard history={[]} wrongAnswers={[]} cards={[]} cardProgress={{}} navigate={vi.fn()} startQuiz={vi.fn()} setGeneralQuery={vi.fn()} />)
    expect(screen.getByText('Good morning, learner.')).toBeTruthy()
  })

  it('completes a perfect quiz and shows the all-correct flashcard message', async () => {
    render(<App />)
    await enterQuiz()

    for (let index = 0; index < localQuestions.length; index += 1) {
      const question = localQuestions[index]
      const correctText = question.options[question.correctAnswer]
      const correctButton = screen.getAllByRole('button').find((button) => button.textContent.includes(correctText))
      fireEvent.click(correctButton)
      await screen.findByText('Correct Answer!')
      const nextName = index === localQuestions.length - 1 ? /view results/i : /next question/i
      fireEvent.click(screen.getByRole('button', { name: nextName }))
      if (index < localQuestions.length - 1) {
        await screen.findByText(localQuestions[index + 1].question)
      }
    }

    await screen.findByText('Your performance summary')
    expect(screen.getByText('10/10 correct answers')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /review flashcards/i }))
    await screen.findByText('Learning deck')
    await screen.findByText('What is the capital of Australia?')
  })

  it('locks an incorrect answer, highlights the correct option and generates a flashcard', async () => {
    render(<App />)
    await enterQuiz()

    const wrongKey = localQuestions[0].correctAnswer === 'A' ? 'B' : 'A'
    const wrongText = localQuestions[0].options[wrongKey]
    fireEvent.click(screen.getByRole('button', { name: new RegExp(wrongText) }))

    await screen.findByText('Incorrect Answer!')
    const wrongButton = screen.getByRole('button', { name: new RegExp(wrongText) })
    const correctButton = screen.getByRole('button', { name: new RegExp(localQuestions[0].options.B) })
    expect(wrongButton.className).toContain('wrong')
    expect(correctButton.className).toContain('correct')
    expect(wrongButton.disabled).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: /next question/i }))
    await waitFor(() => expect(screen.getByText(localQuestions[1].question)).toBeTruthy())
  })

  it('restores quiz progress after a refresh', async () => {
    const firstRender = render(<App />)
    await enterQuiz()
    const correctText = localQuestions[0].options[localQuestions[0].correctAnswer]
    const correctButton = screen.getAllByRole('button').find((button) => button.textContent.includes(correctText))
    fireEvent.click(correctButton)
    await screen.findByText('Correct Answer!')
    await waitFor(() => expect(JSON.parse(localStorage.getItem('smartquiz-progress')).selectedAnswer).toBe('B'))

    firstRender.unmount()
    render(<App />)
    await screen.findByText(localQuestions[0].question)
    await screen.findByText('Correct Answer!')
    expect(screen.getByRole('button', { name: /next question/i }).disabled).toBe(false)
  })

  it('shows all 20 General Knowledge topic cards', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /start learning/i })[0])
    const generalButtons = await screen.findAllByRole('button', { name: /general knowledge/i })
    fireEvent.click(generalButtons[0])
    await screen.findByText('Choose a knowledge topic')
    expect(screen.getAllByRole('button', { name: /start quiz/i })).toHaveLength(20)
  })

  it('adds the 19 supplied General Knowledge cards to the flashcard collection', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /start learning/i })[0])
    const flashcardButtons = await screen.findAllByRole('button', { name: /flashcards/i })
    fireEvent.click(flashcardButtons[0])
    await screen.findByText('What is the capital of Australia?')
    const metric = screen.getByText('Total Flashcards').closest('.metric-card')
    expect(metric.textContent).toContain('19')
  })

  it('flips, navigates and updates learning status on the animated flashcard deck', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /start learning/i })[0])
    const flashcardButtons = await screen.findAllByRole('button', { name: /flashcards/i })
    fireEvent.click(flashcardButtons[0])
    await screen.findByText('What is the capital of Australia?')

    const activeCard = screen.getByRole('button', { name: /Flashcard:/ })
    expect(document.querySelectorAll('.flashcard-stack-card')).toHaveLength(2)
    fireEvent.keyDown(activeCard, { key: 'Enter' })
    await waitFor(() => expect(activeCard.style.transform).toContain('rotateY(180deg)'))

    fireEvent.keyDown(activeCard, { key: 'ArrowRight' })
    await screen.findByText('Which planet is known as the Red Planet?')
    fireEvent.click(screen.getByRole('button', { name: /need practice/i }))
    await screen.findByText('What is the largest ocean on Earth?')
    await waitFor(() => expect(JSON.parse(localStorage.getItem('smartquiz-card-progress'))['seed-gk-02'].status).toBe('Need Practice'))
  })

  it('creates, searches, edits and deletes a custom flashcard', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /start learning/i })[0])
    const flashcardButtons = await screen.findAllByRole('button', { name: /flashcards/i })
    fireEvent.click(flashcardButtons[0])
    fireEvent.click(await screen.findByRole('button', { name: /new flashcard/i }))

    fireEvent.change(screen.getByLabelText('Question'), { target: { value: 'What is a custom card?' } })
    fireEvent.change(screen.getByLabelText('Correct answer'), { target: { value: 'A saved learning note' } })
    fireEvent.change(screen.getByLabelText('Explanation'), { target: { value: 'Custom cards help reinforce personal knowledge.' } })
    fireEvent.click(screen.getByRole('button', { name: /create card/i }))
    await screen.findByText('What is a custom card?')

    fireEvent.change(screen.getByPlaceholderText('Search flashcards...'), { target: { value: 'not found' } })
    await screen.findByText('No matching cards')
    fireEvent.change(screen.getByPlaceholderText('Search flashcards...'), { target: { value: 'custom card' } })
    await screen.findByText('What is a custom card?')

    fireEvent.click(screen.getByRole('button', { name: /edit card/i }))
    fireEvent.change(screen.getByLabelText('Question'), { target: { value: 'Updated custom question?' } })
    fireEvent.click(screen.getByRole('button', { name: /save changes/i }))
    await screen.findByText('Updated custom question?')

    fireEvent.click(screen.getByRole('button', { name: /know it/i }))
    fireEvent.click(screen.getByRole('button', { name: /delete card/i }))
    fireEvent.change(screen.getByPlaceholderText('Search flashcards...'), { target: { value: '' } })
    await screen.findByText('What is the capital of Australia?')
  })
})
