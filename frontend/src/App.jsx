import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Historico from './pages/Historico'
import { WebScraper, EmailSender, AnalisadorAcoes, ConversionTool, DashboardDados, BotAutomacao } from './pages/Tools'
import './styles/global.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/"                  element={<Dashboard />} />
            <Route path="/web-scraper"       element={<WebScraper />} />
            <Route path="/email-sender"      element={<EmailSender />} />
            <Route path="/analisador-acoes"  element={<AnalisadorAcoes />} />
            <Route path="/conversor"         element={<ConversionTool />} />
            <Route path="/dashboard"         element={<DashboardDados />} />
            <Route path="/bot-automacao"     element={<BotAutomacao />} />
            <Route path="/historico"         element={<Historico />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
