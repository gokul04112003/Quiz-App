export const GENERAL_KNOWLEDGE_TOPICS = [
  { id: 'world-history', name: 'World History', description: 'Civilizations, empires, wars and turning points.', icon: 'landmark', accent: '#6366f1', difficulty: 'Medium' },
  { id: 'indian-history', name: 'Indian History', description: 'Ancient, medieval and modern Indian heritage.', icon: 'scroll', accent: '#f97316', difficulty: 'Medium' },
  { id: 'indian-geography', name: 'Indian Geography', description: 'States, rivers, mountains and climate.', icon: 'map', accent: '#10b981', difficulty: 'Medium' },
  { id: 'world-geography', name: 'World Geography', description: 'Continents, oceans, countries and landscapes.', icon: 'globe', accent: '#0ea5e9', difficulty: 'Medium' },
  { id: 'science-tech', name: 'Science & Technology', description: 'Core science and modern technology.', icon: 'atom', accent: '#8b5cf6', difficulty: 'Medium' },
  { id: 'space', name: 'Space and Astronomy', description: 'Planets, stars, missions and the universe.', icon: 'rocket', accent: '#7c3aed', difficulty: 'Medium' },
  { id: 'constitution', name: 'Indian Constitution', description: 'Articles, rights, institutions and governance.', icon: 'scale', accent: '#eab308', difficulty: 'Hard' },
  { id: 'current-affairs', name: 'Current Affairs', description: 'Stable public affairs questions with offline fallback.', icon: 'newspaper', accent: '#ef4444', difficulty: 'Medium' },
  { id: 'sports', name: 'Sports Knowledge', description: 'Games, tournaments, records and athletes.', icon: 'trophy', accent: '#f59e0b', difficulty: 'Easy' },
  { id: 'computer', name: 'Computer Knowledge', description: 'Hardware, software and digital fundamentals.', icon: 'monitor', accent: '#2563eb', difficulty: 'Medium' },
  { id: 'ai', name: 'Artificial Intelligence', description: 'AI concepts, models, ethics and applications.', icon: 'bot', accent: '#a855f7', difficulty: 'Medium' },
  { id: 'personalities', name: 'Famous Personalities', description: 'Influential leaders, creators and pioneers.', icon: 'users', accent: '#ec4899', difficulty: 'Medium' },
  { id: 'organizations', name: 'World Organizations', description: 'Global institutions and international bodies.', icon: 'building', accent: '#14b8a6', difficulty: 'Medium' },
  { id: 'countries-capitals', name: 'Countries and Capitals', description: 'Country-capital pairs around the world.', icon: 'flag', accent: '#3b82f6', difficulty: 'Easy' },
  { id: 'general-science', name: 'General Science', description: 'Physics, chemistry and biology essentials.', icon: 'flask', accent: '#22c55e', difficulty: 'Easy' },
  { id: 'environment', name: 'Environment and Nature', description: 'Ecology, conservation and natural systems.', icon: 'leaf', accent: '#16a34a', difficulty: 'Easy' },
  { id: 'inventions', name: 'Inventions and Discoveries', description: 'Breakthroughs that transformed life.', icon: 'lightbulb', accent: '#f97316', difficulty: 'Medium' },
  { id: 'business-economics', name: 'Business and Economics', description: 'Markets, trade, finance and enterprise.', icon: 'briefcase', accent: '#0d9488', difficulty: 'Medium' },
  { id: 'literature', name: 'Literature and Books', description: 'Authors, works and literary traditions.', icon: 'book', accent: '#9333ea', difficulty: 'Medium' },
  { id: 'awards', name: 'Awards and Achievements', description: 'Major prizes, honors and milestones.', icon: 'award', accent: '#d97706', difficulty: 'Medium' },
]

export const getTopic = (id) => GENERAL_KNOWLEDGE_TOPICS.find((topic) => topic.id === id)
