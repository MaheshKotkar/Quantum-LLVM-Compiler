# Frontend-Backend Integration Guide

## 🎯 Overview

The Quantum-LLVM Compiler now has a complete full-stack architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend (Vite)                    │
│  ┌────────────┬──────────────┬─────────────┬──────────────┐│
│  │ Input Form │ Code Editor  │ Output View │ Analysis     ││
│  └────────────┴──────────────┴─────────────┴──────────────┘│
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP/JSON API
┌──────────────────────────▼──────────────────────────────────┐
│                    Flask REST API Server                     │
│  ┌────────────┬──────────────┬─────────────┬──────────────┐│
│  │ /quantum   │ /classical   │ /examples   │ /health      ││
│  └────────────┴──────────────┴─────────────┴──────────────┘│
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│              Quantum-LLVM Compiler Core                      │
│  ┌────────────┬──────────────┬─────────────┬──────────────┐│
│  │ Parser     │ IR Builder   │ Optimizer   │ Emitter      ││
│  └────────────┴──────────────┴─────────────┴──────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
quantum-llvm-compiler/
├── api/                          # Backend API server
│   ├── server.py                 # Flask REST API
│   ├── requirements.txt          # API dependencies
│   └── outputs/                  # Temporary compilation outputs
│
├── project/                      # React frontend
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── hooks/                # Custom React hooks
│   │   │   └── useCompilerAPI.js # API integration hook
│   │   └── context/              # Global state management
│   ├── .env                      # Environment config
│   └── package.json
│
├── src/                          # Core compiler source
├── examples/                     # Example code files
├── setup-integration.sh          # Automated setup
├── run-dev.sh                    # Development server
└── run-prod.sh                   # Production server
```

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

```bash
# Run automated setup
chmod +x setup-integration.sh
./setup-integration.sh

# Start development servers (both frontend & backend with hot reload)
./run-dev.sh

# OR start production server (optimized build)
./run-prod.sh
```

### Option 2: Manual Setup

#### Backend Setup

```bash
# Create virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r api/requirements.txt

# Start Flask server
python api/server.py
```

#### Frontend Setup

```bash
# Install dependencies
cd project
npm install

# Development mode (with hot reload)
npm run dev

# Production build
npm run build
```

## 🔌 API Endpoints

### Base URL
- Development: `http://localhost:5000/api`
- Production: Configure in `.env.production`

### Endpoints

#### 1. Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "compiler": "quantum-llvm-compiler"
}
```

#### 2. Compile Quantum Code
```http
POST /api/compile/quantum
Content-Type: application/json

{
  "code": "qreg q[2]; h q[0]; cx q[0], q[1];",
  "optimize": true,
  "entanglement_aware": true
}
```

**Response:**
```json
{
  "success": true,
  "outputs": {
    "llvm_ir": "; LLVM IR code...",
    "optimized_qasm": "OPENQASM 2.0; ...",
    "machine_code": "; Assembly code..."
  },
  "analysis": {
    "num_qubits": 2,
    "num_gates": 5,
    "depth": 3,
    "entanglement": {...},
    "gate_counts": {"h": 1, "cx": 1}
  },
  "simulation": {
    "results": {"00": 512, "11": 512},
    "shots": 1024
  },
  "stages": [
    {"name": "Parsing", "duration": 0.023, "details": "..."},
    ...
  ],
  "total_time": 0.456
}
```

#### 3. Compile Classical Code
```http
POST /api/compile/classical
Content-Type: application/json

{
  "code": "int main() { return 0; }",
  "language": "c",
  "optimize": true
}
```

**Response:**
```json
{
  "success": true,
  "outputs": {
    "llvm_ir": "; LLVM IR code...",
    "optimized_ir": "; Optimized IR...",
    "machine_code": "; Assembly code..."
  },
  "analysis": {
    "total_lines": 10,
    "instructions": 25,
    "data_definitions": 3
  },
  "stages": [...],
  "total_time": 0.123
}
```

#### 4. Get Examples
```http
GET /api/examples
```

**Response:**
```json
{
  "quantum": [
    {
      "name": "grover",
      "file": "grover.qasm",
      "code": "..."
    }
  ],
  "classical": [...],
  "assembly": [...]
}
```

## 🎨 Frontend Integration

### Using the API Hook

```jsx
import { useCompilerAPI } from '../hooks/useCompilerAPI';

function CompilerComponent() {
  const { compileQuantum, compileClassical, loading, error } = useCompilerAPI();

  const handleCompile = async () => {
    try {
      const result = await compileQuantum(code, {
        optimize: true,
        entanglement_aware: true
      });
      
      console.log('Compilation successful:', result);
      // Use result.outputs.llvm_ir, result.analysis, etc.
    } catch (err) {
      console.error('Compilation failed:', err);
    }
  };

  return (
    <button onClick={handleCompile} disabled={loading}>
      {loading ? 'Compiling...' : 'Compile'}
    </button>
  );
}
```

### Using Context for Global State

```jsx
import { useCompiler } from '../context/CompilerContext';

function OutputDisplay() {
  const { compilationResult } = useCompiler();

  return (
    <div>
      {compilationResult && (
        <pre>{compilationResult.outputs.llvm_ir}</pre>
      )}
    </div>
  );
}
```

## 🔧 Configuration

### Environment Variables

**Frontend (`.env`):**
```env
VITE_API_URL=http://localhost:5000/api
```

**Production (`.env.production`):**
```env
VITE_API_URL=https://your-production-domain.com/api
```

### CORS Configuration

The Flask server is configured with CORS to allow frontend requests:

```python
from flask_cors import CORS
app = Flask(__name__)
CORS(app)  # Allows all origins in development
```

For production, restrict CORS:
```python
CORS(app, origins=["https://your-frontend-domain.com"])
```

## 🚦 Development Workflow

### 1. Start Development Servers

```bash
./run-dev.sh
```

This starts:
- Flask API on `http://localhost:5000`
- React dev server on `http://localhost:5173`

### 2. Make Changes

- **Frontend**: Edit files in `project/src/` - hot reload automatic
- **Backend**: Edit `api/server.py` - auto-reload enabled

### 3. Test API

```bash
# Health check
curl http://localhost:5000/api/health

# Compile quantum code
curl -X POST http://localhost:5000/api/compile/quantum \
  -H "Content-Type: application/json" \
  -d '{"code":"qreg q[2]; h q[0]; cx q[0],q[1];","optimize":true}'
```

## 📦 Production Deployment

### Build Frontend

```bash
cd project
npm run build
# Creates project/dist/
```

### Deploy Backend

The Flask server serves the built frontend:

```bash
source .venv/bin/activate
python api/server.py
# Serves frontend at http://localhost:5000
# API at http://localhost:5000/api
```

### Deploy to Cloud

#### Option 1: Single Server (Flask + Static Files)

```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 api.server:app
```

#### Option 2: Separate Frontend/Backend

**Frontend (Vercel/Netlify):**
- Build: `npm run build`
- Publish: `project/dist`
- Set `VITE_API_URL` to backend URL

**Backend (Heroku/Railway/AWS):**
- Procfile: `web: gunicorn api.server:app`
- Set CORS origins

## 🧪 Testing

### Test Backend API

```python
# test_api.py
import requests

BASE_URL = "http://localhost:5000/api"

def test_health():
    response = requests.get(f"{BASE_URL}/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_compile_quantum():
    payload = {
        "code": "qreg q[2]; h q[0];",
        "optimize": True
    }
    response = requests.post(f"{BASE_URL}/compile/quantum", json=payload)
    assert response.status_code == 200
    assert "outputs" in response.json()

if __name__ == "__main__":
    test_health()
    test_compile_quantum()
    print("✅ All tests passed!")
```

### Test Frontend

```bash
cd project
npm run test  # If tests are configured
```

## 🔍 Troubleshooting

### Issue: CORS Errors

**Solution:** Ensure Flask CORS is enabled:
```python
from flask_cors import CORS
CORS(app)
```

### Issue: API Connection Failed

**Check:**
1. Backend server running: `curl http://localhost:5000/api/health`
2. Correct API URL in frontend `.env`
3. No firewall blocking port 5000

### Issue: Import Errors in Backend

**Solution:**
```bash
source .venv/bin/activate
pip install -r api/requirements.txt
```

### Issue: Frontend Build Fails

**Solution:**
```bash
cd project
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📊 Performance Optimization

### Backend

- Use caching for repeated compilations
- Implement request queuing for heavy loads
- Add Redis for session management

### Frontend

- Code splitting: `import()`
- Lazy load components
- Optimize bundle size
- Use production build

## 🔐 Security Considerations

### Input Validation

```python
@app.route('/api/compile/quantum', methods=['POST'])
def compile_quantum():
    # Validate input
    data = request.json
    if not data or 'code' not in data:
        return jsonify({'error': 'Invalid input'}), 400
    
    # Sanitize code
    code = data['code'][:10000]  # Limit size
    ...
```

### Rate Limiting

```python
from flask_limiter import Limiter

limiter = Limiter(app, key_func=lambda: request.remote_addr)

@app.route('/api/compile/quantum', methods=['POST'])
@limiter.limit("10 per minute")
def compile_quantum():
    ...
```

## 📈 Monitoring

### Add Logging

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.route('/api/compile/quantum', methods=['POST'])
def compile_quantum():
    logger.info(f"Compilation request from {request.remote_addr}")
    ...
```

### Track Metrics

```python
from prometheus_flask_exporter import PrometheusMetrics

metrics = PrometheusMetrics(app)
```

## 🎯 Next Steps

1. **Add Authentication**: JWT tokens for user management
2. **Database**: Store compilation history
3. **WebSockets**: Real-time compilation progress
4. **Code Sharing**: Share compilations via links
5. **Visualization**: Interactive circuit diagrams
6. **Benchmarking**: Performance comparison tools

## 📚 Additional Resources

- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [LLVM Documentation](https://llvm.org/docs/)
- [Qiskit Documentation](https://qiskit.org/documentation/)

## 🤝 Contributing

See main `README.md` for contribution guidelines.

## 📄 License

Same as parent project - MIT License
