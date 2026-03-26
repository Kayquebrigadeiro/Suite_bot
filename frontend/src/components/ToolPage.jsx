import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

export default function ToolPage({ title, subtitle, icon, onSubmit, fields, resultLabel = 'Resultado' }) {
  const [form, setForm]     = useState({})
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const handle = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async () => {
    setLoading(true)
    setError('')
    setResult('')
    try {
      const data = await onSubmit(form)
      setResult(data.result || JSON.stringify(data, null, 2))
    } catch (e) {
      setError('Erro ao processar. Verifique sua DEEPSEEK_API_KEY e tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const copyResult = () => navigator.clipboard.writeText(result)

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{icon} {title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>

      <div className="card">
        {fields.map(f => (
          <div className="form-group" key={f.key}>
            <label>{f.label}</label>
            {f.type === 'select' ? (
              <select value={form[f.key] || f.default || ''} onChange={e => handle(f.key, e.target.value)}>
                {f.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            ) : (
              <textarea
                rows={f.rows || 4}
                placeholder={f.placeholder}
                value={form[f.key] || ''}
                onChange={e => handle(f.key, e.target.value)}
              />
            )}
          </div>
        ))}

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={submit} disabled={loading}>
            {loading ? <><span className="spinner" /> Processando...</> : '✨ Executar'}
          </button>
          {result && (
            <button className="btn btn-secondary" onClick={copyResult}>
              📋 Copiar resultado
            </button>
          )}
        </div>

        {error && (
          <div style={{ marginTop: '1rem', padding: '10px 14px', background: 'rgba(248,113,113,0.1)', border: '1px solid var(--danger)', borderRadius: '8px', color: 'var(--danger)', fontSize: '13px' }}>
            {error}
          </div>
        )}

        {result && (
          <div>
            <div style={{ margin: '1rem 0 0.5rem', fontSize: '12px', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {resultLabel}
            </div>
            <div className="result-box">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
