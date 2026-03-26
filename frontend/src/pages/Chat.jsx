import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'

const SESSION_KEY = 'ai_suite_session'

function getSession() {
  let s = localStorage.getItem(SESSION_KEY)
  if (!s) { s = crypto.randomUUID(); localStorage.setItem(SESSION_KEY, s) }
  return s
}

export default function Chat() {
  const [messages, setMessages] = useState([])
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const sessionId               = useRef(getSession())
  const bottomRef               = useRef(null)

  useEffect(() => {
    fetch(`/chat/history/${sessionId.current}`)
      .then(r => r.json())
      .then(data => setMessages(data.map(m => ({ role: m.role, content: m.content }))))
      .catch(() => {})
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(m => [...m, { role: 'user', content: userMsg }])
    setLoading(true)

    setMessages(m => [...m, { role: 'assistant', content: '' }])

    try {
      const resp = await fetch('/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, session_id: sessionId.current }),
      })

      const reader = resp.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const lines = decoder.decode(value).split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              if (data.chunk) {
                setMessages(m => {
                  const updated = [...m]
                  updated[updated.length - 1] = {
                    ...updated[updated.length - 1],
                    content: updated[updated.length - 1].content + data.chunk
                  }
                  return updated
                })
              }
            } catch {}
          }
        }
      }
    } catch {
      setMessages(m => {
        const updated = [...m]
        updated[updated.length - 1] = { ...updated[updated.length - 1], content: '❌ Erro ao conectar com a IA.' }
        return updated
      })
    }
    setLoading(false)
  }

  const clearChat = async () => {
    await fetch(`/chat/history/${sessionId.current}`, { method: 'DELETE' })
    setMessages([])
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">💬 Chat IA</h1>
          <p className="page-subtitle">Converse com o DeepSeek — histórico salvo automaticamente</p>
        </div>
        <button className="btn btn-danger" onClick={clearChat}>🗑 Limpar histórico</button>
      </div>

      <div className="card chat-container">
        <div className="chat-messages">
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text2)', marginTop: '2rem' }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>🤖</div>
              <p>Olá! Como posso ajudar você hoje?</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>
              {m.role === 'assistant'
                ? <ReactMarkdown>{m.content || '▌'}</ReactMarkdown>
                : m.content
              }
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="chat-input-row">
          <textarea
            placeholder="Digite sua mensagem... (Enter para enviar, Shift+Enter para nova linha)"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            disabled={loading}
          />
          <button className="btn btn-primary" onClick={send} disabled={loading || !input.trim()}>
            {loading ? <span className="spinner" /> : '➤'}
          </button>
        </div>
      </div>
    </div>
  )
}
