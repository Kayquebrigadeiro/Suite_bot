"""
routes/tools.py — Os 6 projetos do portfólio
"""

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import get_db, HistoryEntry
from services.deepseek import chat_completion

router = APIRouter(prefix="/tools", tags=["tools"])


def save_history(db, tool, input_text, output_text):
    db.add(HistoryEntry(tool=tool, input_text=input_text[:500], output_text=output_text[:1000]))
    db.commit()


# ── Schemas ───────────────────────────────────────────────────────────────────

class ScraperRequest(BaseModel):
    url: str
    tipo: str = "precos"

class EmailRequest(BaseModel):
    assunto: str
    mensagem_template: str
    contatos: str
    personalizar: bool = True

class AcoesRequest(BaseModel):
    tickers: str
    periodo: str = "1y"

class ConversaoRequest(BaseModel):
    conteudo: str
    formato_entrada: str
    formato_saida: str

class DashboardRequest(BaseModel):
    dados: str
    tipo_grafico: str = "barras"
    coluna_x: str = ""
    coluna_y: str = ""

class AutomacaoRequest(BaseModel):
    tarefa: str
    tipo: str = "selenium"


# ── 1. Web Scraper ────────────────────────────────────────────────────────────

@router.post("/web-scraper")
async def web_scraper(req: ScraperRequest, db: Session = Depends(get_db)):
    tipo_map = {"precos": "preços de produtos", "noticias": "notícias e artigos", "informacoes": "informações gerais"}
    messages = [
        {"role": "system", "content": (
            "Você é especialista em web scraping com Python. "
            "Gere um script Python completo usando requests e BeautifulSoup. "
            "O script deve coletar dados, tratar erros, usar delay entre requisições "
            "e salvar em CSV e Excel com pandas. Comente em português."
        )},
        {"role": "user", "content": (
            f"Crie um web scraper para coletar {tipo_map.get(req.tipo, 'dados')} do site: {req.url}\n\n"
            f"Inclua: User-Agent realista, paginação automática, tratamento de erros, "
            f"salvamento em CSV e Excel com timestamp no nome do arquivo."
        )}
    ]
    result = await chat_completion(messages, max_tokens=3000)
    save_history(db, "web-scraper", req.url, result[:500])
    return {"result": result}


# ── 2. Enviador de Emails ─────────────────────────────────────────────────────

@router.post("/email-sender")
async def email_sender(req: EmailRequest, db: Session = Depends(get_db)):
    messages = [
        {"role": "system", "content": (
            "Você é especialista em automação de e-mails com Python usando smtplib. "
            "Gere código Python completo, funcional e comentado em português."
        )},
        {"role": "user", "content": (
            f"Crie um script Python para enviar e-mails em massa:\n\n"
            f"Assunto: {req.assunto}\n"
            f"Template:\n{req.mensagem_template}\n\n"
            f"Contatos:\n{req.contatos}\n\n"
            f"{'Personalize com {nome} e {empresa} para cada contato.' if req.personalizar else ''}\n\n"
            f"Use smtplib com Gmail (senha de app), inclua delay entre envios, "
            f"tratamento de erros e relatório CSV ao final."
        )}
    ]
    result = await chat_completion(messages, max_tokens=3000)
    save_history(db, "email-sender", req.assunto, result[:500])
    return {"result": result}


# ── 3. Analisador de Ações ────────────────────────────────────────────────────

@router.post("/analisador-acoes")
async def analisador_acoes(req: AcoesRequest, db: Session = Depends(get_db)):
    messages = [
        {"role": "system", "content": (
            "Você é especialista em análise de ações com Python. "
            "Gere código Python completo usando yfinance, pandas e matplotlib. "
            "Comente tudo em português."
        )},
        {"role": "user", "content": (
            f"Crie um analisador de ações para: {req.tickers} | Período: {req.periodo}\n\n"
            f"Inclua: coleta com yfinance, médias móveis MM20 e MM50, RSI (14), "
            f"Bandas de Bollinger, gráficos matplotlib com tema escuro (preço + volume + RSI), "
            f"estatísticas no terminal e exportação em Excel e CSV."
        )}
    ]
    result = await chat_completion(messages, max_tokens=3000)
    save_history(db, "analisador-acoes", req.tickers, result[:500])
    return {"result": result}


# ── 4. Conversor de Arquivos ──────────────────────────────────────────────────

@router.post("/conversor-arquivos")
async def conversor_arquivos(req: ConversaoRequest, db: Session = Depends(get_db)):
    messages = [
        {"role": "system", "content": (
            "Você é especialista em manipulação de arquivos com pandas. "
            "Gere código Python completo para conversão entre formatos. "
            "Comente em português e trate todos os erros."
        )},
        {"role": "user", "content": (
            f"Crie um script Python para converter {req.formato_entrada.upper()} → {req.formato_saida.upper()} "
            f"com pandas.\n\nAmostra:\n{req.conteudo[:1000]}\n\n"
            f"Inclua: leitura, tratamento de erros, timestamp no nome do arquivo de saída, "
            f"ajuste automático de colunas se o destino for Excel."
        )}
    ]
    result = await chat_completion(messages, max_tokens=2000)
    save_history(db, "conversor-arquivos", f"{req.formato_entrada}→{req.formato_saida}", result[:500])
    return {"result": result}


# ── 5. Dashboard de Análise de Dados ─────────────────────────────────────────

@router.post("/dashboard")
async def dashboard(req: DashboardRequest, db: Session = Depends(get_db)):
    messages = [
        {"role": "system", "content": (
            "Você é especialista em análise de dados com pandas e matplotlib/plotly. "
            "Gere código Python completo para analisar e visualizar dados. "
            "Comente em português."
        )},
        {"role": "user", "content": (
            f"Analise os dados abaixo e gere um script Python com gráfico de {req.tipo_grafico}:\n\n"
            f"Dados:\n{req.dados[:3000]}\n\n"
            f"{'Eixo X: ' + req.coluna_x if req.coluna_x else ''}\n"
            f"{'Eixo Y: ' + req.coluna_y if req.coluna_y else ''}\n\n"
            f"Inclua: leitura com pandas, estatísticas descritivas no terminal, "
            f"gráfico bem formatado com matplotlib, e exportação do gráfico como PNG."
        )}
    ]
    result = await chat_completion(messages, max_tokens=3000)
    save_history(db, "dashboard", req.tipo_grafico, result[:500])
    return {"result": result}


# ── 6. Bot de Automação ───────────────────────────────────────────────────────

@router.post("/bot-automacao")
async def bot_automacao(req: AutomacaoRequest, db: Session = Depends(get_db)):
    lib_map = {"selenium": "Selenium WebDriver", "pyautogui": "PyAutoGUI", "geral": "Selenium e PyAutoGUI"}
    messages = [
        {"role": "system", "content": (
            "Você é especialista em automação com Python usando Selenium e PyAutoGUI. "
            "Gere código Python completo, comentado em português, com tratamento de erros e logging."
        )},
        {"role": "user", "content": (
            f"Crie um bot de automação usando {lib_map.get(req.tipo, 'Selenium')} para:\n\n"
            f"{req.tarefa}\n\n"
            f"Inclua: configuração do WebDriver Chrome com options, tratamento de exceções, "
            f"delays realistas (time.sleep), logging das ações e instruções de uso."
        )}
    ]
    result = await chat_completion(messages, max_tokens=3000)
    save_history(db, "bot-automacao", req.tarefa[:200], result[:500])
    return {"result": result}
