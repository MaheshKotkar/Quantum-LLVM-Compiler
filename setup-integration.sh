#!/bin/bash
# Complete integration setup script

echo "🚀 Setting up Quantum-LLVM Compiler with React Frontend Integration"
echo "=================================================================="

# Navigate to project root
cd "$(dirname "$0")"

# Step 1: Install Python dependencies for API
echo ""
echo "📦 Step 1: Installing Python API dependencies..."
if [ ! -d ".venv" ]; then
    python3 -m venv .venv
fi
source .venv/bin/activate
pip install -r api/requirements.txt
echo "✅ Python dependencies installed"

# Step 2: Install React dependencies
echo ""
echo "📦 Step 2: Installing React frontend dependencies..."
cd project
npm install
echo "✅ React dependencies installed"

# Step 3: Build frontend
echo ""
echo "🔨 Step 3: Building React frontend..."
npm run build
echo "✅ Frontend built successfully"

cd ..

# Step 4: Create run script
echo ""
echo "📝 Step 4: Creating run scripts..."

cat > run-dev.sh << 'EOF'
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
EOF

chmod +x run-dev.sh

cat > run-prod.sh << 'EOF'
#!/bin/bash
# Production mode - serves built frontend through Flask

source .venv/bin/activate
echo "🚀 Starting production server..."
echo "Server: http://localhost:5000"
python api/server.py
EOF

chmod +x run-prod.sh

echo "✅ Run scripts created"

# Step 5: Test backend
echo ""
echo "🧪 Step 5: Testing backend..."
source .venv/bin/activate
python -c "
from api.server import app
print('✅ Backend imports successful')
"

echo ""
echo "=================================================================="
echo "✅ Setup Complete!"
echo "=================================================================="
echo ""
echo "📖 Usage:"
echo "  Development mode (hot reload):"
echo "    ./run-dev.sh"
echo ""
echo "  Production mode (optimized):"
echo "    ./run-prod.sh"
echo ""
echo "🌐 URLs:"
echo "  Frontend (dev): http://localhost:5173"
echo "  Frontend (prod): http://localhost:5000"
echo "  Backend API: http://localhost:5000/api"
echo ""
echo "🔍 API Endpoints:"
echo "  POST /api/compile/quantum - Compile quantum code"
echo "  POST /api/compile/classical - Compile classical code"
echo "  GET /api/examples - Get example codes"
echo "  GET /api/health - Health check"
