#!/bin/bash
# start.sh — Inicia backend e frontend juntos

echo "🤖 Iniciando AI Suite..."

# Backend
cd backend
if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "⚠️  Configure sua DEEPSEEK_API_KEY no arquivo backend/.env"
fi

if [ ! -d "venv" ]; then
  echo "📦 Criando ambiente virtual Python..."
  python3 -m venv venv
fi

source venv/bin/activate
pip install -r requirements.txt -q

echo "🚀 Iniciando backend em http://localhost:8000"
uvicorn main:app --reload &
BACKEND_PID=$!

# Frontend
cd ../frontend

if [ ! -d "node_modules" ]; then
  echo "📦 Instalando dependências do frontend..."
  npm install
fi

echo "🚀 Iniciando frontend em http://localhost:5173"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ AI Suite rodando!"
echo "   Frontend : http://localhost:5173"
echo "   Backend  : http://localhost:8000"
echo "   API Docs : http://localhost:8000/docs"
echo ""
echo "Pressione Ctrl+C para encerrar."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
