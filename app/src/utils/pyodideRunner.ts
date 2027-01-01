// Lazy-loads Pyodide (CPython compiled to WebAssembly) from CDN
// so real Python 3 runs 100% client-side with zero backend (GitHub Pages compatible).

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (options: { batched: (msg: string) => void }) => void;
  setStderr: (options: { batched: (msg: string) => void }) => void;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

const PYODIDE_VERSION = '0.27.5';
const PYODIDE_BASE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

export type PyodideStatus = 'idle' | 'loading' | 'ready' | 'error';

let pyodidePromise: Promise<PyodideInterface> | null = null;
let currentStatus: PyodideStatus = 'idle';
const statusListeners = new Set<(s: PyodideStatus) => void>();

function setStatus(next: PyodideStatus) {
  currentStatus = next;
  statusListeners.forEach((fn) => fn(next));
}

export function getPyodideStatus(): PyodideStatus {
  return currentStatus;
}

export function subscribePyodideStatus(fn: (s: PyodideStatus) => void): () => void {
  statusListeners.add(fn);
  fn(currentStatus);
  return () => {
    statusListeners.delete(fn);
  };
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide script')));
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Pyodide from CDN'));
    document.head.appendChild(script);
  });
}

export async function getPyodide(): Promise<PyodideInterface> {
  if (!pyodidePromise) {
    setStatus('loading');
    pyodidePromise = (async () => {
      try {
        await loadScript(`${PYODIDE_BASE_URL}pyodide.js`);
        if (!window.loadPyodide) {
          throw new Error('Pyodide loader did not initialize.');
        }
        const instance = await window.loadPyodide({ indexURL: PYODIDE_BASE_URL });
        setStatus('ready');
        return instance;
      } catch (err) {
        setStatus('error');
        pyodidePromise = null;
        throw err;
      }
    })();
  }
  return pyodidePromise;
}

export function warmPyodide(): void {
  if (currentStatus === 'idle') {
    void getPyodide().catch(() => {
      // background warm failure is handled when user runs code
    });
  }
}

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  result: string | null;
  error: string | null;
  durationMs: number;
}

export async function runPythonCode(code: string): Promise<PythonRunResult> {
  const start = performance.now();
  const pyodide = await getPyodide();

  const stdoutLines: string[] = [];
  const stderrLines: string[] = [];

  pyodide.setStdout({ batched: (msg) => stdoutLines.push(msg) });
  pyodide.setStderr({ batched: (msg) => stderrLines.push(msg) });

  try {
    const wrapped = `
import ast

_user_code = ${JSON.stringify(code)}
_ns = {"__name__": "__main__"}
_tree = ast.parse(_user_code, mode="exec")
_last_val = None
if _tree.body and isinstance(_tree.body[-1], ast.Expr):
    _last_expr = ast.Expression(_tree.body.pop().value)
    exec(compile(_tree, "<playground>", "exec"), _ns)
    _last_val = eval(compile(_last_expr, "<playground>", "eval"), _ns)
else:
    exec(compile(_tree, "<playground>", "exec"), _ns)
repr(_last_val) if _last_val is not None else None
`;
    const rawResult = await pyodide.runPythonAsync(wrapped);
    const durationMs = Math.round(performance.now() - start);
    return {
      stdout: stdoutLines.join('\n'),
      stderr: stderrLines.join('\n'),
      result: rawResult !== undefined && rawResult !== null ? String(rawResult) : null,
      error: null,
      durationMs,
    };
  } catch (err) {
    const durationMs = Math.round(performance.now() - start);
    return {
      stdout: stdoutLines.join('\n'),
      stderr: stderrLines.join('\n'),
      result: null,
      error: err instanceof Error ? err.message : String(err),
      durationMs,
    };
  }
}

export interface TraceFrame {
  line: number;
  vars: Array<{ name: string; value: string; type: string }>;
  stdout: string;
}

export interface TraceResult {
  frames: TraceFrame[];
  error: string | null;
}

export async function tracePythonCode(code: string): Promise<TraceResult> {
  const pyodide = await getPyodide();
  const stdoutLines: string[] = [];
  pyodide.setStdout({ batched: (msg) => stdoutLines.push(msg) });
  pyodide.setStderr({ batched: (msg) => stdoutLines.push(msg) });

  try {
    const tracerScript = `
import sys, json

_frames = []
_code_str = ${JSON.stringify(code)}
_compiled = compile(_code_str, "<trace>", "exec")
_ns = {"__name__": "__main__"}
_buf = []

class _Capture:
    def write(self, s):
        _buf.append(s)
    def flush(self):
        pass

def _tracer(frame, event, arg):
    if frame.f_code.co_filename == "<trace>" and event == "line":
        if len(_frames) < 120:
            snap = []
            for k, v in frame.f_locals.items():
                if not k.startswith("_") and k != "__builtins__":
                    try:
                        r = repr(v)
                        if len(r) > 48:
                            r = r[:45] + "..."
                        snap.append({"name": str(k), "value": r, "type": type(v).__name__})
                    except Exception:
                        pass
            _frames.append({
                "line": frame.f_lineno,
                "vars": snap,
                "stdout": "".join(_buf),
            })
    return _tracer

_old_out = sys.stdout
sys.stdout = _Capture()
try:
    sys.settrace(_tracer)
    exec(_compiled, _ns)
finally:
    sys.settrace(None)
    sys.stdout = _old_out

# Append final state after last line
_final_snap = []
for k, v in _ns.items():
    if not k.startswith("_") and k != "__builtins__":
        try:
            r = repr(v)
            if len(r) > 48:
                r = r[:45] + "..."
            _final_snap.append({"name": str(k), "value": r, "type": type(v).__name__})
        except Exception:
            pass
_frames.append({"line": -1, "vars": _final_snap, "stdout": "".join(_buf)})
json.dumps(_frames)
`;
    const rawJson = await pyodide.runPythonAsync(tracerScript);
    const frames = JSON.parse(String(rawJson)) as TraceFrame[];
    return { frames, error: null };
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    const lines = raw.trim().split('\n');
    return {
      frames: [],
      error: lines[lines.length - 1] || raw,
    };
  }
}

export async function checkPythonChallenge(
  userCode: string,
  testCode: string
): Promise<{ passed: boolean; message: string; stdout: string }> {
  const pyodide = await getPyodide();
  const stdoutLines: string[] = [];
  pyodide.setStdout({ batched: (msg) => stdoutLines.push(msg) });
  pyodide.setStderr({ batched: (msg) => stdoutLines.push(msg) });

  try {
    const combined = `
_ns = {"__name__": "__main__"}
exec(${JSON.stringify(userCode)}, _ns)
exec(${JSON.stringify(testCode)}, _ns)
`;
    await pyodide.runPythonAsync(combined);
    return {
      passed: true,
      message: 'All checks passed! Your Python code works as expected.',
      stdout: stdoutLines.join('\n'),
    };
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    const lines = raw.trim().split('\n');
    const lastLine = lines[lines.length - 1] || raw;
    return {
      passed: false,
      message: lastLine,
      stdout: stdoutLines.join('\n'),
    };
  }
}

export interface TestCaseResult {
  name: string;
  passed: boolean;
  error?: string;
}

export async function runTestSuite(
  userCode: string,
  testCases: Array<{ name: string; testCode: string }>
): Promise<{ allPassed: boolean; results: TestCaseResult[]; setupError: string | null }> {
  const pyodide = await getPyodide();
  const stdoutLines: string[] = [];
  pyodide.setStdout({ batched: (msg) => stdoutLines.push(msg) });
  pyodide.setStderr({ batched: (msg) => stdoutLines.push(msg) });

  try {
    const runner = `
import ast, inspect, json

_ns = {"__name__": "__main__"}
_setup_err = None
try:
    exec(${JSON.stringify(userCode)}, _ns)
except Exception as _e:
    _setup_err = f"{type(_e).__name__}: {_e}"

_results = []
if _setup_err is None:
    for _tc in ${JSON.stringify(testCases)}:
        try:
            _code_obj = compile(_tc["testCode"], "<test>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
            _coro = eval(_code_obj, _ns)
            if inspect.isawaitable(_coro):
                await _coro
            _results.append({"name": _tc["name"], "passed": True})
        except Exception as _e:
            _results.append({"name": _tc["name"], "passed": False, "error": f"{type(_e).__name__}: {_e}"})

json.dumps({"setupError": _setup_err, "results": _results})
`;
    const raw = await pyodide.runPythonAsync(runner);
    const parsed = JSON.parse(String(raw)) as {
      setupError: string | null;
      results: TestCaseResult[];
    };
    const allPassed =
      !parsed.setupError && parsed.results.length > 0 && parsed.results.every((r) => r.passed);
    return { allPassed, results: parsed.results, setupError: parsed.setupError };
  } catch (err) {
    return {
      allPassed: false,
      results: [],
      setupError: err instanceof Error ? err.message : String(err),
    };
  }
}
