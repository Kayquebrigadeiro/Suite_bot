import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/',                 icon: '🏠', label: 'Dashboard' },
  { section: 'Projetos' },
  { to: '/web-scraper',      icon: '🌐', label: 'Web Scraper' },
  { to: '/email-sender',     icon: '📧', label: 'Enviador de Emails' },
  { to: '/analisador-acoes', icon: '📈', label: 'Analisador de Ações' },
  { to: '/conversor',        icon: '📁', label: 'Conversor de Arquivos' },
  { to: '/dashboard',        icon: '📊', label: 'Dashboard de Dados' },
  { to: '/bot-automacao',    icon: '🤖', label: 'Bot de Automação' },
  { section: 'Sistema' },
  { to: '/historico',        icon: '🕘', label: 'Histórico' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>🐍</span>
        <span>Python Suite</span>
      </div>
      {navItems.map((item, i) =>
        item.section ? (
          <div key={i} className="sidebar-section">{item.section}</div>
        ) : (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        )
      )}
    </aside>
  )
}
