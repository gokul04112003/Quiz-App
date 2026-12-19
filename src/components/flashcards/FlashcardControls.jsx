import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronLeft, ChevronRight, CircleAlert, CircleHelp } from 'lucide-react'

export function FlashcardControls({ index, total, onNavigate, onStatus, statusConfirm }) {
  const statuses = [
    { label: 'Need Practice', icon: CircleAlert, className: 'status-practice' },
    { label: 'Almost Know', icon: CircleHelp, className: 'status-almost' },
    { label: 'Know It', icon: CheckCircle2, className: 'status-know' },
  ]
  return (
    <div className="flashcard-controls-wrap">
      <div className="flashcard-controls">
        <button className="btn btn-secondary" onClick={() => onNavigate('prev')} disabled={index === 0}><ChevronLeft size={18} /> Previous</button>
        {statuses.map(({ label, icon: Icon, className }) => (
          <motion.button
            key={label}
            className={`btn ${className}`}
            onClick={() => onStatus(label)}
            animate={{ scale: statusConfirm === label ? 1.08 : 1 }}
            whileTap={{ scale: .96 }}
          >
            <Icon size={18} /> {label}
          </motion.button>
        ))}
        <button className="btn btn-secondary" onClick={() => onNavigate('next')} disabled={index === total - 1}>Next <ChevronRight size={18} /></button>
      </div>
      <AnimatePresence>
        {statusConfirm && (
          <motion.div className="status-confirmation" initial={{ opacity: 0, y: 8, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }}>
            <CheckCircle2 size={16} /> Status saved: {statusConfirm}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
