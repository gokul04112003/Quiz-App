import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, CircleAlert, RotateCcw, Trophy } from 'lucide-react'

export function FlashcardProgress({ index, total, metrics, completion }) {
  const progress = total ? ((index + 1) / total) * 100 : 0
  return (
    <div className="flashcard-progress">
      <div className="flashcard-progress-label">
        <AnimatePresence mode="wait">
          <motion.span key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>Card {index + 1} of {total}</motion.span>
        </AnimatePresence>
        <span>{metrics.learned} learned · {metrics.remaining} remaining · {metrics.difficult} difficult</span>
      </div>
      <div className="progress">
        <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: .45, ease: 'easeOut' }} />
      </div>
      <div className="progress-stat-row">
        <span><CheckCircle2 size={15} /> {metrics.learned} learned</span>
        <span><RotateCcw size={15} /> {metrics.remaining} remaining</span>
        <span><CircleAlert size={15} /> {metrics.difficult} difficult</span>
      </div>
      <AnimatePresence>
        {completion && (
          <motion.div className="completion-banner" initial={{ opacity: 0, scale: .8, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Trophy size={22} /> All cards reviewed — excellent work!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
