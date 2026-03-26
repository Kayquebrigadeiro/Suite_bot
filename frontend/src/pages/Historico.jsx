import { useState, useEffect } from 'react'

const TOOL_LABELS = {
  'corrigir-codigo':   '🐛 Corrigir Código',
  'code-review':       '🔍 Code Review',
  'gerar-testes':      '🧪 Gerar Testes',
  'gerar-readme':      '📄 Gerar README',
  'resumir-pdf':       '📑 Resumir PDF',
  'analisar-curriculo':'📋 Analisar CV',
  'assistente-planilha':'📊 Planilha',
}

export default function Historico() {
  const [entries, setEntries] = useState([])
  const [filter, setFilter]   = useState('')
  const [expanded, setExpanded] = useState(null)

  const load = () => {
    const url = filter ? `/history/?tool=${filter}` : '/history/'
    fetch(url).then(r => r.json()).then(setEntries).catch(() => {})
  }

  useEffect(() => { load() }, [filter])

  const remove = async (id) => {
    await fetch(`/history/${id}`, { method: 'DELETE' })
    load()
  }

  const clearAll = async () => {
    if (!confirm('Limpar todo o histórico?')) return
    await fetch('/history/', { method: 'DELETE' })
    load()
  }

  const fmt = (dt) => new Date(dt).toLocaleString('pt-BR')

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">🕘 Histórico</h1>
          <p className="page-subtitle">Registro de todas as consultas realizadas</p>
        </div>
        <button className="btn btn-danger" onClick={clearAll}>🗑 Limpar tudo</button>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <label>Filtrar por ferramenta</label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">Todas as ferramentas</option>
          {Object.entries(TOOL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      <div className="card">
        {entries.length === 0 ? (
          <p style={{ color: 'var(--text2)', textAlign: 'center', padding: '2rem' }}>Nenhum histórico encontrado.</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Ferramenta</th>
                <th>Input</th>
                <th>Data</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {entries.map(e => (
                <>
                  <tr key={e.id} style={{ cursor: 'pointer' }} onClick={() => setExpanded(expanded === e.id ? null : e.id)}>
                    <td><span className="badge badge-purple">{TOOL_LABELS[e.tool] || e.tool}</span></td>
                    <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text2)' }}>{e.input_text}</td>
                    <td style={{ color: 'var(--text2)', whiteSpace: 'nowrap' }}>{fmt(e.created_at)}</td>
                    <td>
                      <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '11px' }} onClick={ev => { ev.stopPropagation(); remove(e.id) }}>✕</button>
                    </td>
                  </tr>
                  {expanded === e.id && (
                    <tr key={`exp-${e.id}`}>
                      <td colSpan={4} style={{ padding: '0 14px 14px' }}>
                        <div style={{ background: 'var(--bg3)', borderRadius: '8px', padding: '12px', fontSize: '12px', whiteSpace: 'pre-wrap', color: 'var(--text2)' }}>
                          <strong style={{ color: 'var(--text)', display: 'block', marginBottom: '6px' }}>Resposta:</strong>
                          {e.output_text}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
