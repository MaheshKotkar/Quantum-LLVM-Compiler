#!/bin/bash
# Production mode - serves built frontend through Flask

source .venv/bin/activate
echo "🚀 Starting production server..."
echo "Server: http://localhost:5000"
python api/server.py
