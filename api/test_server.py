#!/usr/bin/env python3
"""
Test Server for Quantum-LLVM Compiler
Provides basic API endpoints for frontend development
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
from pathlib import Path

# Add project root to path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root))

app = Flask(__name__)
CORS(app)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "Test server is running"})

@app.route('/api/compile/quantum', methods=['POST'])
def compile_quantum():
    data = request.json
    return jsonify({
        "success": True,
        "outputs": {
            "llvm_ir": "; Sample LLVM IR\ndefine void @main() {\nentry:\n  ret void\n}",
            "qasm": "OPENQASM 2.0;\ninclude \"qelib1.inc\";\nqreg q[2];\ncreg c[2];",
            "simulation_results": {"0": 500, "1": 524}
        },
        "analysis": {
            "qubits": 2,
            "depth": 4,
            "gates": {"h": 2, "cx": 1}
        }
    })

@app.route('/api/compile/classical', methods=['POST'])
def compile_classical():
    data = request.json
    return jsonify({
        "success": True,
        "outputs": {
            "llvm_ir": "; Sample Classical LLVM IR\ndefine i32 @main() {\nentry:\n  ret i32 0\n}",
            "assembly": "section .text\n  global _start",
        },
        "analysis": {
            "instructions": 5,
            "basic_blocks": 1,
            "variables": 2
        }
    })

@app.route('/api/examples', methods=['GET'])
def get_examples():
    examples_dir = project_root / 'examples'
    examples = []
    if examples_dir.exists():
        for file in examples_dir.glob('**/*.qasm'):
            examples.append({"name": file.name, "path": str(file.relative_to(project_root))})
    return jsonify({"examples": examples})

if __name__ == '__main__':
    app.run(port=5000, debug=True)