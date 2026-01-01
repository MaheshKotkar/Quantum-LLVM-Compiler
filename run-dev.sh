#!/bin/bash
# Development mode - runs both frontend and backend

# Start backend in background
source .venv/bin/activate
python api/server.py &
BACKEND_PID=$!

# Start frontend dev server
cd project
npm run dev &
FRONTEND_PID=$!

# Wait for interrupt
echo "🚀 Development servers running!"
echo "Frontend: http://localhost:5173"
echo "Backend: http://localhost:5000"
echo "Press Ctrl+C to stop both servers"

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
