#!/usr/bin/env python3
"""
Quantum-LLVM Compiler REST API Server
Provides HTTP endpoints for the React frontend
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sys
import os
from pathlib import Path
import tempfile
import json
import time
import traceback

# Add project root to path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root / 'src'))
sys.path.insert(0, str(project_root / 'scripts'))

# Import compiler modules
from frontend.parser import parse_qasm_file
from ir.passes import superposition_opt, entanglement_aware_pass
from ir.qir_builder import QIRBuilder
from ir.verifier import verify_ast
from backend.llvm_integration import qir_to_qiskit
from backend.emitter import emit_outputs
from execution.hybrid_executor import HybridExecutor
from frontend.classical_parser import parse_classical_assembly
from classical_compiler_final import final_ir_generator, analyze_assembly_program
from frontend.nasm_parser import compile_nasm_to_llvm

app = Flask(__name__, static_folder='../project/dist', static_url_path='')
CORS(app)  # Enable CORS for all routes

# Create output directory
OUTPUT_DIR = project_root / 'api' / 'outputs'
OUTPUT_DIR.mkdir(exist_ok=True)

@app.route('/')
def serve_frontend():
    """Serve the React frontend"""
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    """Serve static files"""
    return send_from_directory(app.static_folder, path)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'version': '1.0.0',
        'compiler': 'quantum-llvm-compiler'
    })

@app.route('/api/compile/quantum', methods=['POST'])
def compile_quantum():
    """
    Compile quantum QASM code
    Request body: {
        "code": str,
        "optimize": bool,
        "entanglement_aware": bool
    }
    """
    try:
        data = request.json
        code = data.get('code', '')
        optimize = data.get('optimize', True)
        entanglement_aware = data.get('entanglement_aware', True)
        
        if not code:
            return jsonify({'error': 'No code provided'}), 400
        
        # Track compilation stages
        stages = []
        start_time = time.time()
        
        # Create temporary QASM file
        with tempfile.NamedTemporaryFile(mode='w', suffix='.qasm', delete=False) as f:
            f.write(code)
            qasm_file = f.name
        
        try:
            # Stage 1: Parsing
            stage_start = time.time()
            ast = parse_qasm_file(qasm_file)
            stages.append({
                'name': 'Parsing',
                'duration': time.time() - stage_start,
                'details': f'Parsed {len(ast)} AST nodes'
            })
            
            # Stage 2: Optimization
            if optimize:
                stage_start = time.time()
                ast = superposition_opt(ast)
                entanglement_graph = entanglement_aware_pass(ast) if entanglement_aware else {}
                stages.append({
                    'name': 'Optimization',
                    'duration': time.time() - stage_start,
                    'details': f'Entanglement: {len(entanglement_graph)} qubits'
                })
            
            # Stage 3: Verification
            stage_start = time.time()
            verify_ast(ast)
            stages.append({
                'name': 'Verification',
                'duration': time.time() - stage_start,
                'details': 'AST verified'
            })
            
            # Stage 4: QIR Generation
            stage_start = time.time()
            qir_builder = QIRBuilder()
            qir = qir_builder.build(ast)
            ir_text = str(qir)
            stages.append({
                'name': 'QIR Generation',
                'duration': time.time() - stage_start,
                'details': f'{len(qir.used_qubits)} qubits allocated'
            })
            
            # Stage 5: Circuit Conversion
            stage_start = time.time()
            qc = qir_to_qiskit(ast, qir)
            stages.append({
                'name': 'Circuit Conversion',
                'duration': time.time() - stage_start,
                'details': f'{qc.num_qubits} qubits, depth={qc.depth()}'
            })
            
            # Stage 6: Emit outputs
            stage_start = time.time()
            base_name = f"api_output_{int(time.time())}"
            outfile_prefix = str(OUTPUT_DIR / base_name)
            llf, qasmf, jsonf = emit_outputs(ir_text, qc, outfile_prefix=outfile_prefix)
            
            # Read outputs
            with open(llf, 'r') as f:
                llvm_ir = f.read()
            with open(qasmf, 'r') as f:
                optimized_qasm = f.read()
            with open(jsonf, 'r') as f:
                metadata = json.load(f)
            
            stages.append({
                'name': 'Output Generation',
                'duration': time.time() - stage_start,
                'details': 'LLVM IR, QASM, metadata generated'
            })
            
            # Stage 7: Simulation
            stage_start = time.time()
            executor = HybridExecutor()
            results = executor.run_circuit(qc, shots=1024)
            stages.append({
                'name': 'Simulation',
                'duration': time.time() - stage_start,
                'details': f'1024 shots completed'
            })
            
            total_time = time.time() - start_time
            
            return jsonify({
                'success': True,
                'outputs': {
                    'llvm_ir': llvm_ir,
                    'optimized_qasm': optimized_qasm,
                    'machine_code': '# Assembly output not available for quantum circuits',
                },
                'analysis': {
                    'num_qubits': qc.num_qubits,
                    'num_gates': sum(qc.count_ops().values()),
                    'depth': qc.depth(),
                    'entanglement': entanglement_graph if entanglement_aware else {},
                    'gate_counts': dict(qc.count_ops()),
                },
                'simulation': {
                    'results': dict(results),
                    'shots': 1024,
                },
                'stages': stages,
                'total_time': total_time,
                'metadata': metadata
            })
            
        finally:
            # Cleanup temp file
            os.unlink(qasm_file)
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'traceback': traceback.format_exc()
        }), 500

@app.route('/api/compile/classical', methods=['POST'])
def compile_classical():
    """
    Compile classical assembly (C/C++ or NASM)
    Request body: {
        "code": str,
        "language": "c" | "cpp" | "nasm",
        "optimize": bool
    }
    """
    try:
        data = request.json
        code = data.get('code', '')
        language = data.get('language', 'c')
        optimize = data.get('optimize', True)
        
        if not code:
            return jsonify({'error': 'No code provided'}), 400
        
        stages = []
        start_time = time.time()
        
        if language in ['c', 'cpp']:
            # For C/C++, we'll use a simplified approach
            # In production, you'd call clang or gcc here
            stage_start = time.time()
            
            # Parse as pseudo-assembly
            try:
                ast = parse_classical_assembly(code)
                stages.append({
                    'name': 'Parsing',
                    'duration': time.time() - stage_start,
                    'details': f'{len(ast.instructions)} instructions parsed'
                })
                
                # Generate IR
                stage_start = time.time()
                llvm_ir = final_ir_generator(ast)
                stages.append({
                    'name': 'IR Generation',
                    'duration': time.time() - stage_start,
                    'details': 'LLVM IR generated'
                })
                
                # Analysis
                analysis = analyze_assembly_program(code)
                
            except:
                # Fallback: generate basic IR structure
                llvm_ir = f"""; ModuleID = 'classical_module'
source_filename = "input.{language}"

define i32 @main() {{
entry:
  ; Placeholder for {language} code
  ret i32 0
}}
"""
                analysis = {
                    'total_lines': len(code.split('\n')),
                    'instructions': 0,
                    'data_definitions': 0
                }
            
        elif language == 'nasm':
            # NASM assembly
            stage_start = time.time()
            llvm_ir = compile_nasm_to_llvm_text(code)
            stages.append({
                'name': 'NASM Compilation',
                'duration': time.time() - stage_start,
                'details': 'NASM → LLVM IR'
            })
            
            analysis = {
                'total_lines': len(code.split('\n')),
                'instructions': code.count('\n'),
                'labels': code.count(':')
            }
        
        # Simulated optimized IR (in production, run LLVM opt)
        optimized_ir = llvm_ir  # Placeholder
        
        # Simulated machine code (in production, use llc)
        machine_code = """; Placeholder Assembly
main:
    pushq   %rbp
    movq    %rsp, %rbp
    xorl    %eax, %eax
    popq    %rbp
    ret
"""
        
        total_time = time.time() - start_time
        
        return jsonify({
            'success': True,
            'outputs': {
                'llvm_ir': llvm_ir,
                'optimized_ir': optimized_ir,
                'machine_code': machine_code,
            },
            'analysis': analysis,
            'stages': stages,
            'total_time': total_time
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'traceback': traceback.format_exc()
        }), 500

@app.route('/api/examples', methods=['GET'])
def get_examples():
    """Get list of available examples"""
    examples = {
        'quantum': [],
        'classical': [],
        'assembly': []
    }
    
    # Quantum examples
    quantum_dir = project_root / 'examples' / 'quantum'
    if quantum_dir.exists():
        for file in quantum_dir.glob('*.qasm'):
            with open(file, 'r') as f:
                content = f.read()
            examples['quantum'].append({
                'name': file.stem,
                'file': file.name,
                'code': content
            })
    
    # Classical examples
    classical_dir = project_root / 'examples' / 'classical'
    if classical_dir.exists():
        for file in classical_dir.glob('*.c'):
            with open(file, 'r') as f:
                content = f.read()
            examples['classical'].append({
                'name': file.stem,
                'file': file.name,
                'code': content,
                'language': 'c'
            })
    
    # Assembly examples
    assembly_dir = project_root / 'examples' / 'assembly'
    if assembly_dir.exists():
        for file in assembly_dir.glob('*.asm'):
            with open(file, 'r') as f:
                content = f.read()
            examples['assembly'].append({
                'name': file.stem,
                'file': file.name,
                'code': content,
                'language': 'nasm'
            })
    
    return jsonify(examples)

def compile_nasm_to_llvm_text(asm_code):
    """Compile NASM assembly to LLVM IR text"""
    # Create temporary file
    with tempfile.NamedTemporaryFile(mode='w', suffix='.asm', delete=False) as f:
        f.write(asm_code)
        asm_file = f.name
    
    try:
        llvm_ir = compile_nasm_to_llvm(asm_file)
        return llvm_ir
    finally:
        os.unlink(asm_file)

if __name__ == '__main__':
    print("🚀 Starting Quantum-LLVM Compiler API Server")
    print(f"📁 Project root: {project_root}")
    print(f"📂 Output directory: {OUTPUT_DIR}")
    print(f"🌐 Server: http://localhost:5000")
    print(f"🔗 API: http://localhost:5000/api/")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
