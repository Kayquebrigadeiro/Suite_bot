import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const tools = [
  {
    to: '/web-scraper',
    icon: '🌐',
    title: 'Web Scraper',
    desc: 'Coleta dados de sites, extrai preços, notícias ou informações e salva em planilhas',
    libs: ['requests', 'BeautifulSoup', 'pandas'],
  },
  {
    to: '/email-sender',
    icon: '📧',
    title: 'Enviador Automático de Emails',
    desc: 'Envia e-mails em massa, personaliza mensagens e automatiza relatórios',
    libs: ['smtplib', 'email'],
  },
  {
    to: '/analisador-acoes',
    icon: '📈',
    title: 'Analisador de Ações',
    desc: 'Coleta dados da bolsa, analisa preços e gera gráficos de investimento',
    libs: ['pandas', 'yfinance', 'Matplotlib'],
  },
  {
    to: '/conversor',
    icon: '📁',
    title: 'Conversor de Arquivos',
    desc: 'Converte Excel → CSV, CSV → Excel, JSON → CSV e muito mais',
    libs: ['pandas'],
  },
  {
    to: '/dashboard',
    icon: '📊',
    title: 'Dashboard de Análise de Dados',
    desc: 'Lê arquivos Excel ou CSV, analisa com Pandas e gera gráficos com Matplotlib',
    libs: ['Python', 'pandas', 'Matplotlib'],
  },
  {
    to: '/bot-automacao',
    icon: '🤖',
    title: 'Bot de Automação',
    desc: 'Envia mensagens automaticamente, preenche formulários e automatiza tarefas repetitivas',
    libs: ['Selenium', 'PyAutoGUI'],
  },
]

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, byTool: {} })

  useEffect(() => {
    fetch('/history/')
      .then(r => r.json())
      .then(data => {
        const byTool = {}
        data.forEach(e => { byTool[e.tool] = (byTool[e.tool] || 0) + 1 })
        setStats({ total: data.length, byTool })
      })
      .catch(() => {})
  }, [])

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">🐍 Python Portfolio Suite</h1>
        <p className="page-subtitle">
          6 projetos Python integrados com IA — Kayque Moura Gregorio
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Códigos gerados</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">6</div>
          <div className="stat-label">Projetos no portfólio</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{Object.keys(stats.byTool).length}</div>
          <div className="stat-label">Ferramentas usadas</div>
        </div>
      </div>

      <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '1rem' }}>Projetos</h2>
      <div className="tool-grid">
        {tools.map(t => (
          <Link key={t.to} to={t.to} className="tool-card">
            <div className="tool-card-icon">{t.icon}</div>
            <div className="tool-card-title">{t.title}</div>
            <div className="tool-card-desc">{t.desc}</div>
            <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {t.libs.map(lib => (
                <span key={lib} className="tool-card-tag">{lib}</span>
              ))}
            </div>
            {stats.byTool[t.to.slice(1)] && (
              <div style={{ marginTop: '6px', fontSize: '11px', color: 'var(--accent)' }}>
                ✓ {stats.byTool[t.to.slice(1)]}x gerado
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}
