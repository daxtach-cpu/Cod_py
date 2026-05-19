import { useState, useEffect } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs";
import "prismjs/components/prism-python";
import "prismjs/themes/prism-tomorrow.css";
import { Play, RotateCcw, Terminal } from "lucide-react";

interface CodeEditorProps {
  initialCode: string;
  lessonId: string;
}

declare global {
  interface Window {
    loadPyodide: any;
  }
}

export default function CodeEditor({ initialCode, lessonId }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [pyodide, setPyodide] = useState<any>(null);

  // Reset code when lesson changes
  useEffect(() => {
    setCode(initialCode);
    setOutput([]);
  }, [initialCode, lessonId]);

  // Load Pyodide
  useEffect(() => {
    async function initPyodide() {
      if (window.loadPyodide) {
        const py = await window.loadPyodide();
        setPyodide(py);
      }
    }
    initPyodide();
  }, []);

  const runCode = async () => {
    if (!pyodide) {
      setOutput(["Le moteur Python est en cours de chargement..."]);
      return;
    }

    setIsRunning(true);
    setOutput([]);
    
    try {
      // Intercept print
      pyodide.runPython(`
import sys
import io
sys.stdout = io.StringIO()
      `);

      await pyodide.runPythonAsync(code);

      const stdout = pyodide.runPython("sys.stdout.getvalue()");
      setOutput(stdout.split("\n").filter((line: string) => line !== ""));
    } catch (err: any) {
      setOutput([`Erreur : ${err.message}`]);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput([]);
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center justify-between bg-slate-900 rounded-t-xl px-4 py-2">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-mono text-slate-300">app.py</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={resetCode}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Réinitialiser
          </button>
          <button 
            onClick={runCode}
            disabled={isRunning}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-md transition-all ${
              isRunning 
              ? "bg-slate-700 text-slate-400" 
              : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-900/20"
            }`}
          >
            <Play className={`w-3 h-3 ${isRunning ? "animate-pulse" : ""}`} />
            {isRunning ? "Exécution..." : "Exécuter"}
          </button>
        </div>
      </div>

      <div className="bg-slate-950 rounded-b-xl shadow-2xl overflow-hidden border border-slate-800">
        <div className="max-h-[400px] overflow-y-auto">
          <Editor
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => highlight(code, languages.python, "python")}
            padding={24}
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 14,
              minHeight: '200px',
              backgroundColor: 'transparent',
              color: '#93c5fd'
            }}
            className="focus:outline-none"
          />
        </div>

        {/* Output Console */}
        {(output.length > 0 || isRunning) && (
          <div className="border-t border-slate-800 bg-slate-900/50 p-4 font-mono text-sm group">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Console de sortie</span>
            </div>
            <div className="space-y-1">
              {output.length === 0 && isRunning && (
                <div className="text-slate-500 animate-pulse">Exécution du script...</div>
              )}
              {output.map((line, i) => (
                <div key={i} className={line.startsWith("Erreur") ? "text-red-400" : "text-emerald-400"}>
                  <span className="text-slate-600 mr-2 opacity-50">{">"}</span>
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
