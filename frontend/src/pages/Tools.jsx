import ToolPage from '../components/ToolPage'

const api = (path, body) =>
  fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then(r => { if (!r.ok) throw new Error(r.statusText); return r.json() })


// ── 1. Web Scraper ────────────────────────────────────────────────────────────
export function WebScraper() {
  return (
    <ToolPage
      icon="🌐"
      title="Web Scraper"
      subtitle="Gera um script Python com requests e BeautifulSoup para coletar dados de qualquer site"
      onSubmit={f => api('/tools/web-scraper', { url: f.url, tipo: f.tipo || 'precos' })}
      fields={[
        {
          key: 'tipo', label: 'O que coletar', type: 'select', default: 'precos',
          options: [
            { value: 'precos',     label: 'Preços de produtos' },
            { value: 'noticias',   label: 'Notícias e artigos' },
            { value: 'informacoes',label: 'Informações gerais' },
          ],
        },
        {
          key: 'url', label: 'URL do site alvo',
          placeholder: 'https://books.toscrape.com',
          rows: 1,
        },
      ]}
      resultLabel="Script Python gerado"
    />
  )
}


// ── 2. Enviador de Emails ─────────────────────────────────────────────────────
export function EmailSender() {
  return (
    <ToolPage
      icon="📧"
      title="Enviador Automático de Emails"
      subtitle="Gera script Python com smtplib para enviar e-mails em massa personalizados"
      onSubmit={f => api('/tools/email-sender', {
        assunto: f.assunto,
        mensagem_template: f.mensagem,
        contatos: f.contatos,
        personalizar: true,
      })}
      fields={[
        {
          key: 'assunto', label: 'Assunto do e-mail',
          placeholder: 'Ex: Proposta de parceria para {nome}',
          rows: 1,
        },
        {
          key: 'mensagem', label: 'Template da mensagem (use {nome} e {empresa})',
          placeholder: 'Olá {nome},\n\nEspero que esteja bem! Trabalho na área de tecnologia e...',
          rows: 6,
        },
        {
          key: 'contatos', label: 'Contatos (um por linha: nome, email, empresa)',
          placeholder: 'Carlos Silva, carlos@email.com, Tech Ltda\nAna Pereira, ana@email.com, Startup BR',
          rows: 5,
        },
      ]}
      resultLabel="Script Python gerado"
    />
  )
}


// ── 3. Analisador de Ações ────────────────────────────────────────────────────
export function AnalisadorAcoes() {
  return (
    <ToolPage
      icon="📈"
      title="Analisador de Ações"
      subtitle="Gera script Python com yfinance e matplotlib para analisar ações da B3 e EUA"
      onSubmit={f => api('/tools/analisador-acoes', {
        tickers: f.tickers,
        periodo: f.periodo || '1y',
      })}
      fields={[
        {
          key: 'tickers', label: 'Tickers das ações (separados por vírgula)',
          placeholder: 'Ex: PETR4.SA, VALE3.SA, AAPL, MSFT',
          rows: 1,
        },
        {
          key: 'periodo', label: 'Período de análise', type: 'select', default: '1y',
          options: [
            { value: '1mo', label: '1 mês' },
            { value: '3mo', label: '3 meses' },
            { value: '6mo', label: '6 meses' },
            { value: '1y',  label: '1 ano' },
            { value: '2y',  label: '2 anos' },
            { value: '5y',  label: '5 anos' },
          ],
        },
      ]}
      resultLabel="Script Python gerado"
    />
  )
}


// ── 4. Conversor de Arquivos ──────────────────────────────────────────────────
export function ConversionTool() {
  return (
    <ToolPage
      icon="📁"
      title="Conversor de Arquivos"
      subtitle="Gera script Python com pandas para converter entre Excel, CSV e JSON"
      onSubmit={f => api('/tools/conversor-arquivos', {
        conteudo: f.conteudo || '',
        formato_entrada: f.entrada || 'excel',
        formato_saida: f.saida || 'csv',
      })}
      fields={[
        {
          key: 'entrada', label: 'Formato de entrada', type: 'select', default: 'excel',
          options: [
            { value: 'excel', label: 'Excel (.xlsx)' },
            { value: 'csv',   label: 'CSV' },
            { value: 'json',  label: 'JSON' },
          ],
        },
        {
          key: 'saida', label: 'Formato de saída', type: 'select', default: 'csv',
          options: [
            { value: 'csv',   label: 'CSV' },
            { value: 'excel', label: 'Excel (.xlsx)' },
            { value: 'json',  label: 'JSON' },
          ],
        },
        {
          key: 'conteudo', label: 'Amostra dos dados (opcional — cole algumas linhas)',
          placeholder: 'nome,email,empresa\nCarlos,carlos@email.com,Tech Ltda\n...',
          rows: 5,
        },
      ]}
      resultLabel="Script Python gerado"
    />
  )
}


// ── 5. Dashboard de Análise de Dados ─────────────────────────────────────────
export function DashboardDados() {
  return (
    <ToolPage
      icon="📊"
      title="Dashboard de Análise de Dados"
      subtitle="Cole seus dados e receba um script Python com pandas e matplotlib pronto para rodar"
      onSubmit={f => api('/tools/dashboard', {
        dados: f.dados,
        tipo_grafico: f.tipo_grafico || 'barras',
        coluna_x: f.coluna_x || '',
        coluna_y: f.coluna_y || '',
      })}
      fields={[
        {
          key: 'tipo_grafico', label: 'Tipo de gráfico', type: 'select', default: 'barras',
          options: [
            { value: 'barras',     label: 'Barras' },
            { value: 'linha',      label: 'Linha' },
            { value: 'pizza',      label: 'Pizza' },
            { value: 'histograma', label: 'Histograma' },
            { value: 'dispersao',  label: 'Dispersão' },
          ],
        },
        {
          key: 'dados', label: 'Dados (CSV, JSON ou texto estruturado)',
          placeholder: 'mes,vendas,meta\nJan,15000,12000\nFev,18000,15000\nMar,22000,18000\n...',
          rows: 8,
        },
        {
          key: 'coluna_x', label: 'Coluna para eixo X (opcional)',
          placeholder: 'Ex: mes', rows: 1,
        },
        {
          key: 'coluna_y', label: 'Coluna para eixo Y (opcional)',
          placeholder: 'Ex: vendas', rows: 1,
        },
      ]}
      resultLabel="Script Python gerado"
    />
  )
}


// ── 6. Bot de Automação ───────────────────────────────────────────────────────
export function BotAutomacao() {
  return (
    <ToolPage
      icon="🤖"
      title="Bot de Automação"
      subtitle="Gera script Python com Selenium ou PyAutoGUI para automatizar tarefas repetitivas"
      onSubmit={f => api('/tools/bot-automacao', {
        tarefa: f.tarefa,
        tipo: f.tipo || 'selenium',
      })}
      fields={[
        {
          key: 'tipo', label: 'Biblioteca', type: 'select', default: 'selenium',
          options: [
            { value: 'selenium',  label: 'Selenium (automação web)' },
            { value: 'pyautogui', label: 'PyAutoGUI (automação desktop)' },
            { value: 'geral',     label: 'Selenium + PyAutoGUI (ambos)' },
          ],
        },
        {
          key: 'tarefa', label: 'Descreva a tarefa que o bot deve executar',
          placeholder: 'Ex: Acessar o site X, fazer login com usuário e senha, baixar todos os relatórios PDF da página "Relatórios" e salvar em uma pasta local...',
          rows: 8,
        },
      ]}
      resultLabel="Script Python gerado"
    />
  )
}
