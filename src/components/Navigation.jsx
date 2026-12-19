import {
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Compass,
  History,
  Home,
  Layers3,
  Moon,
  Settings,
  Sun,
  TrendingUp,
} from 'lucide-react'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'topics', label: 'Explore Topics', icon: Compass },
  { id: 'general', label: 'General Knowledge', icon: Layers3 },
  { id: 'history', label: 'My Quizzes', icon: History },
  { id: 'flashcards', label: 'Flashcards', icon: BrainCircuit },
  { id: 'wrong', label: 'Wrong Answers', icon: CircleHelp },
  { id: 'progress', label: 'Learning Progress', icon: TrendingUp },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({ page, navigate, collapsed, setCollapsed }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand">
        <span className="brand-mark"><BrainCircuit size={22} /></span>
        {!collapsed && <span>SmartQuiz AI</span>}
      </div>
      <div className="nav-label">{!collapsed && 'Workspace'}</div>
      {NAV.map(({ id, label, icon: Icon }) => (
        <button key={id} className={`nav-item ${page === id ? 'active' : ''}`} onClick={() => navigate(id)} title={collapsed ? label : undefined}>
          <Icon size={19} /><span>{!collapsed && label}</span>
        </button>
      ))}
      <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
      {!collapsed && <div className="sidebar-profile"><span className="avatar">LS</span><div><strong>Learning Space</strong><small>Focused learner</small></div></div>}
    </aside>
  )
}

export function MobileNav({ page, navigate }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {NAV.slice(0, 5).map(({ id, label, icon: Icon }) => (
        <button key={id} className={`nav-item ${page === id ? 'active' : ''}`} onClick={() => navigate(id)}>
          <Icon size={18} /><span>{label.split(' ')[0]}</span>
        </button>
      ))}
    </nav>
  )
}

export function Topbar({ theme, setTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-copy"><strong>Smart learning workspace</strong><small>Keep your streak alive</small></div>
      <button className="icon-btn" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
      <div className="avatar">LS</div>
    </header>
  )
}
