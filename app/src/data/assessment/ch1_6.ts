import type { FinalAssessmentProblem } from '../../types/course';

export const CH1_6_PROBLEMS: FinalAssessmentProblem[] = [
  // ================= CHAPTER 1 =================
  {
    id: 'fa-c1-1',
    number: 1,
    chapter: 1,
    title: 'Bytecode Instruction Inspector',
    topics: ['dis', 'Bytecode', 'PVM'],
    difficulty: 'Hard',
    prompt:
      'Write `count_opcodes(fn)` using Python’s built-in `dis.get_instructions(fn)` to return a dictionary mapping each unique opcode name (`inst.opname`) to how many times it appears in `fn`’s bytecode.',
    constraints: ['Use dis.get_instructions(fn)', 'Return a plain dict[str, int]'],
    starterCode: `import dis

def count_opcodes(fn):
    return {}

def sample(x):
    return x + 1

print(count_opcodes(sample))
`,
    solutionCode: `import dis

def count_opcodes(fn):
    counts = {}
    for inst in dis.get_instructions(fn):
        counts[inst.opname] = counts.get(inst.opname, 0) + 1
    return counts`,
    testCases: [
      {
        name: 'Counts opcodes on a function',
        testCode: `def f(a, b): return a + b\nres = count_opcodes(f)\nassert isinstance(res, dict) and sum(res.values()) >= 3\nassert any("RETURN" in k for k in res)`,
      },
      {
        name: 'Exact count matches dis.get_instructions length',
        testCode: `import dis\ndef g(x): y = x * 2; return y - 1\nassert sum(count_opcodes(g).values()) == len(list(dis.get_instructions(g)))`,
      },
    ],
    hint: 'Iterate `for inst in dis.get_instructions(fn):` and count `inst.opname`.',
  },
  {
    id: 'fa-c1-2',
    number: 2,
    chapter: 1,
    title: 'Compound Interest & Doubling Time',
    topics: ['Math', 'Loops', 'Rounding'],
    difficulty: 'Hard',
    prompt:
      'Write `years_to_double(principal, annual_rate)` that calculates how many whole years it takes for `principal` to at least double when compounded annually at `annual_rate` (e.g., `0.08` for 8%). Raise `ValueError` if `principal <= 0` or `annual_rate <= 0`.',
    constraints: ['Raise ValueError for non-positive inputs', 'Return integer year count'],
    starterCode: `def years_to_double(principal, annual_rate):
    return 0
`,
    solutionCode: `def years_to_double(principal, annual_rate):
    if principal <= 0 or annual_rate <= 0:
        raise ValueError("principal and annual_rate must be positive")
    amount = principal
    years = 0
    while amount < principal * 2:
        amount *= 1 + annual_rate
        years += 1
    return years`,
    testCases: [
      {
        name: 'Computes doubling years for 8% and 10%',
        testCode: `assert years_to_double(1000, 0.08) == 10\nassert years_to_double(500, 0.10) == 8`,
      },
      {
        name: 'Validates positive inputs',
        testCode: `ok = False\ntry:\n    years_to_double(1000, 0)\nexcept ValueError:\n    ok = True\nassert ok is True`,
      },
    ],
    hint: 'Loop `while amount < principal * 2:` multiplying `amount *= (1 + annual_rate)`.',
  },
  {
    id: 'fa-c1-3',
    number: 3,
    chapter: 1,
    title: 'Cyclic Variable Rotation',
    topics: ['Tuple Unpacking', 'Algorithms'],
    difficulty: 'Hard',
    prompt:
      'Write `rotate_values(a, b, c, steps)` that rotates the 3 values `(a, b, c)` to the right `steps` times (for `steps = 1`, `(a, b, c)` becomes `(c, a, b)`). Support arbitrarily large `steps` (e.g. `1000001`) in O(1) time using modulo.',
    constraints: ['Must run in O(1) time regardless of steps', 'Handle steps == 0 and negative steps'],
    starterCode: `def rotate_values(a, b, c, steps):
    return (a, b, c)
`,
    solutionCode: `def rotate_values(a, b, c, steps):
    s = steps % 3
    if s == 1:
        return (c, a, b)
    if s == 2:
        return (b, c, a)
    return (a, b, c)`,
    testCases: [
      {
        name: 'Rotates right by 1, 2, and 3',
        testCode: `assert rotate_values(1, 2, 3, 1) == (3, 1, 2)\nassert rotate_values(1, 2, 3, 2) == (2, 3, 1)\nassert rotate_values(1, 2, 3, 3) == (1, 2, 3)`,
      },
      {
        name: 'Handles large and negative steps in O(1)',
        testCode: `assert rotate_values("x", "y", "z", 1000000) == ("z", "x", "y")\nassert rotate_values(10, 20, 30, -1) == (20, 30, 10)`,
      },
    ],
    hint: 'Use `steps % 3` to reduce any step count to 0, 1, or 2.',
  },
  {
    id: 'fa-c1-4',
    number: 4,
    chapter: 1,
    title: 'Safe Expression Evaluator (Syntax vs Runtime)',
    topics: ['compile', 'Exceptions', 'Execution Model'],
    difficulty: 'Hard',
    prompt:
      'Write `classify_code(code_str)` that compiles and runs `code_str` in an isolated dict. Return `"OK"` if it succeeds, `"SYNTAX"` if `SyntaxError` occurs before running, or `"RUNTIME:<ErrorName>"` (e.g. `"RUNTIME:ZeroDivisionError"`) if a runtime exception occurs.',
    constraints: ['Distinguish compile-time SyntaxError from runtime errors', 'Use isolated namespace'],
    starterCode: `def classify_code(code_str):
    return ""
`,
    solutionCode: `def classify_code(code_str):
    try:
        compiled = compile(code_str, "<test>", "exec")
    except SyntaxError:
        return "SYNTAX"
    try:
        exec(compiled, {"__name__": "__main__"})
        return "OK"
    except Exception as e:
        return f"RUNTIME:{type(e).__name__}"`,
    testCases: [
      {
        name: 'Detects valid code, SyntaxError, and RuntimeError',
        testCode: `assert classify_code("x = 1 + 2") == "OK"\nassert classify_code("if True print(1)") == "SYNTAX"\nassert classify_code("x = 10 / 0") == "RUNTIME:ZeroDivisionError"\nassert classify_code("print(missing_var)") == "RUNTIME:NameError"`,
      },
    ],
    hint: 'Call `compile(code_str, "<test>", "exec")` first to catch `SyntaxError`, then `exec(compiled, {})`.',
  },

  // ================= CHAPTER 2 =================
  {
    id: 'fa-c2-1',
    number: 5,
    chapter: 2,
    title: 'requirements.txt Parser & Version Pinning',
    topics: ['Strings', 'Dicts', 'Tooling'],
    difficulty: 'Hard',
    prompt:
      'Write `parse_requirements(text)` that parses a multi-line `requirements.txt` string. Ignore blank lines and `#` comments (including inline `#` comments). Return a dict `{pkg_name_lowercase: version_spec}` (e.g. `"Requests == 2.32.3 # web"` → `{"requests": "==2.32.3"}`, or `""` if unpinned like `"pytest"`).',
    constraints: ['Ignore empty lines and # comments', 'Normalize package names to lowercase', 'Strip spaces around ==, >=, <=, ~='],
    starterCode: `def parse_requirements(text):
    return {}
`,
    solutionCode: `def parse_requirements(text):
    out = {}
    for raw in text.splitlines():
        line = raw.split("#", 1)[0].strip()
        if not line:
            continue
        matched = False
        for op in ("==", ">=", "<=", "~=", "!="):
            if op in line:
                name, ver = line.split(op, 1)
                out[name.strip().lower()] = f"{op}{ver.strip()}"
                matched = True
                break
        if not matched:
            out[line.lower()] = ""
    return out`,
    testCases: [
      {
        name: 'Parses pinned, unpinned, and commented lines',
        testCode: `req = """
# core deps
Requests == 2.32.3  # HTTP
pandas>=2.2.0
pytest
"""
assert parse_requirements(req) == {"requests": "==2.32.3", "pandas": ">=2.2.0", "pytest": ""}`,
      },
    ],
    hint: 'Strip comments first with `raw.split("#", 1)[0].strip()`, then check operators `("==", ">=", "<=", "~=", "!=")`.',
  },
  {
    id: 'fa-c2-2',
    number: 6,
    chapter: 2,
    title: 'Dependency Conflict Detector',
    topics: ['Sets', 'Dicts', 'Pip'],
    difficulty: 'Hard',
    prompt:
      'Write `find_conflicts(env_a, env_b)` where `env_a` and `env_b` are dicts of `{package: version}`. Return a sorted list of package names present in BOTH environments with DIFFERENT versions.',
    constraints: ['Return sorted list of conflicting package names', 'Ignore packages only in one env or with matching versions'],
    starterCode: `def find_conflicts(env_a, env_b):
    return []
`,
    solutionCode: `def find_conflicts(env_a, env_b):
    return sorted(k for k in (env_a.keys() & env_b.keys()) if env_a[k] != env_b[k])`,
    testCases: [
      {
        name: 'Finds mismatched shared packages sorted',
        testCode: `a = {"pandas": "1.5", "requests": "2.31", "numpy": "1.26"}
b = {"pandas": "2.2", "requests": "2.31", "flask": "3.0", "numpy": "2.0"}
assert find_conflicts(a, b) == ["numpy", "pandas"]`,
      },
    ],
    hint: 'Intersect keys with `env_a.keys() & env_b.keys()` and filter where `env_a[k] != env_b[k]`.',
  },
  {
    id: 'fa-c2-3',
    number: 7,
    chapter: 2,
    title: 'Module Shadowing Checker',
    topics: ['sys.stdlib_module_names', 'Strings'],
    difficulty: 'Hard',
    prompt:
      'Write `detect_shadowed_files(filenames)` that takes a list of `.py` filenames (e.g. `["math.py", "app.py", "folder/json.py"]`) and returns a sorted list of filenames whose stem (name without `.py` and folder) matches a Python standard library module in `sys.stdlib_module_names`.',
    constraints: ['Handle paths with / or \\', 'Only check .py files', 'Return original filename strings sorted'],
    starterCode: `import sys

def detect_shadowed_files(filenames):
    return []
`,
    solutionCode: `import sys

def detect_shadowed_files(filenames):
    bad = []
    for f in filenames:
        base = f.replace("\\\\", "/").rsplit("/", 1)[-1]
        if base.endswith(".py"):
            stem = base[:-3]
            if stem in sys.stdlib_module_names:
                bad.append(f)
    return sorted(bad)`,
    testCases: [
      {
        name: 'Flags stdlib-shadowing .py files',
        testCode: `files = ["math.py", "invoice.py", "src/json.py", "notes.txt", "sys.py"]
assert detect_shadowed_files(files) == ["math.py", "src/json.py", "sys.py"]`,
      },
    ],
    hint: 'Extract the basename, strip `.py`, and check `stem in sys.stdlib_module_names`.',
  },
  {
    id: 'fa-c2-4',
    number: 8,
    chapter: 2,
    title: 'CLI Command & Flag Parser',
    topics: ['Strings', 'Dicts', 'CLI'],
    difficulty: 'Hard',
    prompt:
      'Write `parse_cli(tokens)` that parses a list of CLI tokens like `["run", "--env=prod", "--workers", "4", "--verbose"]` into `{"command": "run", "flags": {"env": "prod", "workers": "4", "verbose": True}}`. Rules: first non-flag token is `command` (or `None`), `--k=v` sets `"k": "v"`, `--k val` (when next token does not start with `--`) sets `"k": val`, and standalone `--flag` sets `"flag": True`.',
    constraints: ['Handle --k=v, --k v, and boolean --flag', 'Preserve string values for --k v'],
    starterCode: `def parse_cli(tokens):
    return {"command": None, "flags": {}}
`,
    solutionCode: `def parse_cli(tokens):
    command = None
    flags = {}
    i = 0
    while i < len(tokens):
        tok = tokens[i]
        if tok.startswith("--"):
            body = tok[2:]
            if "=" in body:
                k, v = body.split("=", 1)
                flags[k] = v
            elif i + 1 < len(tokens) and not tokens[i + 1].startswith("--"):
                flags[body] = tokens[i + 1]
                i += 1
            else:
                flags[body] = True
        elif command is None:
            command = tok
        i += 1
    return {"command": command, "flags": flags}`,
    testCases: [
      {
        name: 'Parses mixed flags and command',
        testCode: `res = parse_cli(["build", "--env=prod", "--workers", "4", "--dry-run"])
assert res == {"command": "build", "flags": {"env": "prod", "workers": "4", "dry-run": True}}`,
      },
      {
        name: 'Handles boolean flag followed by another flag',
        testCode: `res = parse_cli(["--verbose", "--port", "8080", "serve"])
assert res == {"command": "serve", "flags": {"verbose": True, "port": "8080"}}`,
      },
    ],
    hint: 'Use a `while i < len(tokens):` loop so you can advance `i += 1` when consuming a flag value.',
  },

  // ================= CHAPTER 3 =================
  {
    id: 'fa-c3-1',
    number: 9,
    chapter: 3,
    title: 'PEP 8 Identifier Validator',
    topics: ['keyword', 'Strings', 'Syntax'],
    difficulty: 'Hard',
    prompt:
      'Write `classify_identifier(name)` returning `"INVALID"` if `name` is not a valid Python identifier (`name.isidentifier()`) OR is a Python keyword (`keyword.iskeyword(name)`), `"CONSTANT"` if all alpha chars are uppercase, `"PASCAL"` if it starts with uppercase and has lowercase chars, or `"SNAKE"` otherwise.',
    constraints: ['Reject keywords like "class" or "for"', 'Handle underscores in constants like MAX_SIZE'],
    starterCode: `import keyword

def classify_identifier(name):
    return "INVALID"
`,
    solutionCode: `import keyword

def classify_identifier(name):
    if not name.isidentifier() or keyword.iskeyword(name):
        return "INVALID"
    if name.isupper():
        return "CONSTANT"
    if name[0].isupper():
        return "PASCAL"
    return "SNAKE"`,
    testCases: [
      {
        name: 'Classifies valid and invalid identifiers',
        testCode: `assert classify_identifier("2bad") == "INVALID"
assert classify_identifier("class") == "INVALID"
assert classify_identifier("MAX_RETRIES") == "CONSTANT"
assert classify_identifier("OrderItem") == "PASCAL"
assert classify_identifier("user_age") == "SNAKE"`,
      },
    ],
    hint: 'Check `not name.isidentifier() or keyword.iskeyword(name)` first.',
  },
  {
    id: 'fa-c3-2',
    number: 10,
    chapter: 3,
    title: 'Indentation Depth & Tab Checker',
    topics: ['Indentation', 'Strings', 'Syntax'],
    difficulty: 'Hard',
    prompt:
      'Write `audit_indentation(code)` that scans lines of Python code. Ignore empty/whitespace-only lines. Raise `TabError` if any line starts with a tab `\\t`. Return a list of `(line_number, indent_spaces)` for all non-empty lines.',
    constraints: ['1-based line numbers', 'Raise TabError if leading whitespace contains \\t'],
    starterCode: `def audit_indentation(code):
    return []
`,
    solutionCode: `def audit_indentation(code):
    result = []
    for idx, line in enumerate(code.splitlines(), start=1):
        if not line.strip():
            continue
        leading = line[:len(line) - len(line.lstrip())]
        if "\\t" in leading:
            raise TabError(f"Tab found on line {idx}")
        result.append((idx, len(leading)))
    return result`,
    testCases: [
      {
        name: 'Measures 4-space indentation levels',
        testCode: `src = "def f():\\n    x = 1\\n\\n    return x"
assert audit_indentation(src) == [(1, 0), (2, 4), (4, 4)]`,
      },
      {
        name: 'Raises TabError on leading tabs',
        testCode: `ok = False\ntry:\n    audit_indentation("if True:\\n\\tpass")\nexcept TabError:\n    ok = True\nassert ok is True`,
      },
    ],
    hint: 'Compute `leading = line[:len(line) - len(line.lstrip())]` and check `"\\t" in leading`.',
  },
  {
    id: 'fa-c3-3',
    number: 11,
    chapter: 3,
    title: 'Comment Stripper (Preserving Strings)',
    topics: ['Strings', 'Parsing', 'Comments'],
    difficulty: 'Hard',
    prompt:
      'Write `strip_comments(line)` that removes a `#` comment from a single line of Python code, EXCEPT `#` characters that appear inside single (`\'...\`) or double (`"..."`) quoted strings! Strip trailing whitespace from the result.',
    constraints: ['Preserve # inside quotes like color = "#fff"', 'Strip # outside quotes and trailing spaces'],
    starterCode: `def strip_comments(line):
    return line
`,
    solutionCode: `def strip_comments(line):
    in_quote = None
    escaped = False
    for i, ch in enumerate(line):
        if escaped:
            escaped = False
            continue
        if ch == "\\\\" and in_quote:
            escaped = True
            continue
        if ch in ("'", '"'):
            if in_quote is None:
                in_quote = ch
            elif in_quote == ch:
                in_quote = None
        elif ch == "#" and in_quote is None:
            return line[:i].rstrip()
    return line.rstrip()`,
    testCases: [
      {
        name: 'Preserves # inside strings and strips real comments',
        testCode: `assert strip_comments('color = "#ff0000"  # red') == 'color = "#ff0000"'
assert strip_comments("x = 10 # set x") == "x = 10"
assert strip_comments("msg = 'it is #1' # ok") == "msg = 'it is #1'"`,
      },
    ],
    hint: 'Track `in_quote` (`None`, `\'`, or `"`) and `escaped` as you scan characters left to right.',
  },
  {
    id: 'fa-c3-4',
    number: 12,
    chapter: 3,
    title: 'Multi-Unit Temperature Converter',
    topics: ['Arithmetic', 'Conditionals', 'Rounding'],
    difficulty: 'Hard',
    prompt:
      'Write `convert_temp(value, from_unit, to_unit)` supporting `"C"`, `"F"`, and `"K"` (case-insensitive). Return the converted value rounded to 2 decimal places. Raise `ValueError` for unknown units or temperatures below absolute zero (`< -273.15C` / `< 0K`).',
    constraints: ['Support C, F, K case-insensitively', 'Validate absolute zero', 'Round output to 2 decimals'],
    starterCode: `def convert_temp(value, from_unit, to_unit):
    return 0.0
`,
    solutionCode: `def convert_temp(value, from_unit, to_unit):
    u1, u2 = from_unit.upper(), to_unit.upper()
    if u1 not in ("C", "F", "K") or u2 not in ("C", "F", "K"):
        raise ValueError("Unsupported unit")
    c = value if u1 == "C" else (value - 32) * 5 / 9 if u1 == "F" else value - 273.15
    if c < -273.15:
        raise ValueError("Below absolute zero")
    out = c if u2 == "C" else c * 9 / 5 + 32 if u2 == "F" else c + 273.15
    return round(out, 2)`,
    testCases: [
      {
        name: 'Converts between C, F, and K',
        testCode: `assert convert_temp(100, "c", "f") == 212.0
assert convert_temp(32, "F", "K") == 273.15
assert convert_temp(300, "k", "c") == 26.85`,
      },
      {
        name: 'Rejects below absolute zero',
        testCode: `ok = False\ntry:\n    convert_temp(-5, "K", "C")\nexcept ValueError:\n    ok = True\nassert ok is True`,
      },
    ],
    hint: 'Normalize `from_unit` to Celsius `c` first, validate `c >= -273.15`, then convert `c` to `to_unit`.',
  },

  // ================= CHAPTER 4 =================
  {
    id: 'fa-c4-1',
    number: 13,
    chapter: 4,
    title: 'Alias & Shared-Reference Detector',
    topics: ['Memory Model', 'id()', 'Lists'],
    difficulty: 'Hard',
    prompt:
      'Write `find_shared_aliases(mapping)` where `mapping` is a dict `{var_name: obj}`. Return a list of lists, where each inner list contains sorted variable names that point to the EXACT SAME object in memory (`id(obj)`), ONLY including groups of 2 or more aliases. Sort the outer list by its first element.',
    constraints: ['Group by id(obj), not ==', 'Only return groups with >= 2 names'],
    starterCode: `def find_shared_aliases(mapping):
    return []
`,
    solutionCode: `def find_shared_aliases(mapping):
    by_id = {}
    for name, obj in mapping.items():
        by_id.setdefault(id(obj), []).append(name)
    groups = [sorted(names) for names in by_id.values() if len(names) >= 2]
    return sorted(groups, key=lambda g: g[0])`,
    testCases: [
      {
        name: 'Detects aliased lists while separating equal copies',
        testCode: `a = [1, 2]\nb = a\nc = a.copy()\nd = {"k": 1}\ne = d\nassert find_shared_aliases({"a": a, "b": b, "c": c, "d": d, "e": e}) == [["a", "b"], ["d", "e"]]`,
      },
    ],
    hint: 'Group variable names into `by_id` keyed by `id(obj)`.',
  },
  {
    id: 'fa-c4-2',
    number: 14,
    chapter: 4,
    title: 'Deep Freeze Mutable Structures',
    topics: ['Mutability', 'Recursion', 'Tuples', 'frozenset'],
    difficulty: 'Hard',
    prompt:
      'Write `deep_freeze(obj)` that recursively converts mutable containers into immutable, hashable equivalents: `list` → `tuple`, `set` → `frozenset`, `dict` → sorted `tuple` of `(key, deep_freeze(val))` pairs. Leave already-immutable scalars untouched.',
    constraints: ['Result must be hashable (hash(deep_freeze(obj)) succeeds)', 'Sort dict items by key'],
    starterCode: `def deep_freeze(obj):
    return obj
`,
    solutionCode: `def deep_freeze(obj):
    if isinstance(obj, list):
        return tuple(deep_freeze(x) for x in obj)
    if isinstance(obj, set):
        return frozenset(deep_freeze(x) for x in obj)
    if isinstance(obj, dict):
        return tuple(sorted((k, deep_freeze(v)) for k, v in obj.items()))
    return obj`,
    testCases: [
      {
        name: 'Freezes nested list/dict/set into hashable object',
        testCode: `data = {"b": [1, {2, 3}], "a": {"x": [4]}}
frozen = deep_freeze(data)
assert hash(frozen) is not None
assert frozen[0] == ("a", (("x", (4,)),))`,
      },
    ],
    hint: 'Recurse on `list`, `set`, and `dict` using `isinstance()`.',
  },
  {
    id: 'fa-c4-3',
    number: 15,
    chapter: 4,
    title: 'Strict Type Coercer',
    topics: ['Type Conversion', 'Booleans', 'Exceptions'],
    difficulty: 'Hard',
    prompt:
      'Write `coerce(value, target_type)` supporting `int`, `float`, `str`, and `bool`. For `bool`: `"true", "1", "yes", "on"` (case-insensitive, stripped) → `True`; `"false", "0", "no", "off"` → `False`; any other string raises `ValueError`. For `int` on a string like `"12.9"`, raise `ValueError` (do not silently truncate).',
    constraints: ['Strict bool parsing for strings', 'Raise ValueError on invalid conversions'],
    starterCode: `def coerce(value, target_type):
    return value
`,
    solutionCode: `def coerce(value, target_type):
    if target_type is bool:
        if isinstance(value, bool):
            return value
        if isinstance(value, str):
            s = value.strip().lower()
            if s in ("true", "1", "yes", "on"):
                return True
            if s in ("false", "0", "no", "off"):
                return False
            raise ValueError(f"Invalid bool string: {value}")
        return bool(value)
    if target_type is int:
        return int(value)
    if target_type is float:
        return float(value)
    if target_type is str:
        return str(value)
    raise ValueError("Unsupported target_type")`,
    testCases: [
      {
        name: 'Parses bool strings strictly and converts numbers',
        testCode: `assert coerce(" YES ", bool) is True
assert coerce("off", bool) is False
assert coerce("42", int) == 42
assert coerce("3.5", float) == 3.5`,
      },
      {
        name: 'Raises ValueError on ambiguous bool string',
        testCode: `ok = False\ntry:\n    coerce("maybe", bool)\nexcept ValueError:\n    ok = True\nassert ok is True`,
      },
    ],
    hint: 'Handle `target_type is bool` with explicit string checks before falling back.',
  },
  {
    id: 'fa-c4-4',
    number: 16,
    chapter: 4,
    title: 'Digital Root & Persistence',
    topics: ['int', 'str', 'Loops'],
    difficulty: 'Hard',
    prompt:
      'Write `additive_persistence(n)` that repeatedly sums the digits of non-negative integer `n` until a single digit remains, returning `(final_digit, steps)`. For example, `9876 -> 30 -> 3` returns `(3, 2)`.',
    constraints: ['Raise ValueError if n < 0', 'Single-digit input returns (n, 0)'],
    starterCode: `def additive_persistence(n):
    return (n, 0)
`,
    solutionCode: `def additive_persistence(n):
    if n < 0:
        raise ValueError("n must be >= 0")
    steps = 0
    while n >= 10:
        n = sum(int(d) for d in str(n))
        steps += 1
    return (n, steps)`,
    testCases: [
      {
        name: 'Computes digital root and step count',
        testCode: `assert additive_persistence(9876) == (3, 2)
assert additive_persistence(5) == (5, 0)
assert additive_persistence(999999999999) == (9, 2)`,
      },
    ],
    hint: 'Loop `while n >= 10:` updating `n = sum(int(d) for d in str(n))`.',
  },

  // ================= CHAPTER 5 =================
  {
    id: 'fa-c5-1',
    number: 17,
    chapter: 5,
    title: 'Bitwise Permission Mask Manager',
    topics: ['Bitwise Operators', 'Sets', 'Flags'],
    difficulty: 'Hard',
    prompt:
      'Given permissions `READ = 1`, `WRITE = 2`, `EXEC = 4`, `ADMIN = 8`, write `apply_permissions(mask, grant=(), revoke=())` that grants the named permissions (`|`) and then revokes (`& ~`) the revoked permissions from integer `mask`. Also write `list_permissions(mask)` returning a sorted list of active permission names.',
    constraints: ['Use bitwise OR, AND, NOT', 'Names are case-insensitive ("read", "WRITE")'],
    starterCode: `PERMS = {"READ": 1, "WRITE": 2, "EXEC": 4, "ADMIN": 8}

def apply_permissions(mask, grant=(), revoke=()):
    return mask

def list_permissions(mask):
    return []
`,
    solutionCode: `PERMS = {"READ": 1, "WRITE": 2, "EXEC": 4, "ADMIN": 8}

def apply_permissions(mask, grant=(), revoke=()):
    for p in grant:
        mask |= PERMS[p.upper()]
    for p in revoke:
        mask &= ~PERMS[p.upper()]
    return mask

def list_permissions(mask):
    return sorted(name for name, bit in PERMS.items() if mask & bit)`,
    testCases: [
      {
        name: 'Grants and revokes bitwise flags accurately',
        testCode: `m = apply_permissions(0, grant=["read", "write", "admin"], revoke=["write"])
assert m == 9
assert list_permissions(m) == ["ADMIN", "READ"]`,
      },
    ],
    hint: 'Grant with `mask |= bit` and revoke with `mask &= ~bit`.',
  },
  {
    id: 'fa-c5-2',
    number: 18,
    chapter: 5,
    title: 'Optimal Coin Change Breakdown',
    topics: ['divmod', '//', '%', 'Greedy'],
    difficulty: 'Hard',
    prompt:
      'Write `make_change(amount, denominations=(500, 100, 50, 20, 10, 5, 1))` using `divmod()` to return a dict `{denom: count}` for denominations with `count > 0`, sorted from largest to smallest denomination.',
    constraints: ['Raise ValueError if amount < 0', 'Omit denominations with 0 count'],
    starterCode: `def make_change(amount, denominations=(500, 100, 50, 20, 10, 5, 1)):
    return {}
`,
    solutionCode: `def make_change(amount, denominations=(500, 100, 50, 20, 10, 5, 1)):
    if amount < 0:
        raise ValueError("amount must be >= 0")
    out = {}
    rem = amount
    for d in sorted(denominations, reverse=True):
        cnt, rem = divmod(rem, d)
        if cnt:
            out[d] = cnt
    return out`,
    testCases: [
      {
        name: 'Breaks down amount using divmod',
        testCode: `assert make_change(675) == {500: 1, 100: 1, 50: 1, 20: 1, 5: 1}
assert make_change(0) == {}`,
      },
    ],
    hint: 'Loop over `sorted(denominations, reverse=True)` and call `cnt, rem = divmod(rem, d)`.',
  },
  {
    id: 'fa-c5-3',
    number: 19,
    chapter: 5,
    title: 'Short-Circuit Rule Evaluator',
    topics: ['Logical Operators', 'Chained Comparisons'],
    difficulty: 'Hard',
    prompt:
      'Write `evaluate_loan(applicant)` where `applicant` is a dict with `"age"`, `"income"`, `"credit_score"`, and `"defaults"`. Return `"APPROVED"` if `21 <= age <= 65`, `defaults == 0`, and (`income >= 60000` or (`income >= 35000` and `credit_score >= 750`)); `"REVIEW"` if `defaults == 0` and `credit_score >= 650`; else `"REJECTED"`.',
    constraints: ['Use chained comparisons', 'Handle missing keys safely with .get()'],
    starterCode: `def evaluate_loan(applicant):
    return "REJECTED"
`,
    solutionCode: `def evaluate_loan(applicant):
    age = applicant.get("age", 0)
    inc = applicant.get("income", 0)
    score = applicant.get("credit_score", 0)
    defaults = applicant.get("defaults", 1)
    if 21 <= age <= 65 and defaults == 0 and (inc >= 60000 or (inc >= 35000 and score >= 750)):
        return "APPROVED"
    if defaults == 0 and score >= 650:
        return "REVIEW"
    return "REJECTED"`,
    testCases: [
      {
        name: 'Classifies APPROVED, REVIEW, and REJECTED',
        testCode: `assert evaluate_loan({"age": 30, "income": 40000, "credit_score": 760, "defaults": 0}) == "APPROVED"
assert evaluate_loan({"age": 30, "income": 25000, "credit_score": 680, "defaults": 0}) == "REVIEW"
assert evaluate_loan({"age": 30, "income": 90000, "credit_score": 800, "defaults": 1}) == "REJECTED"`,
      },
    ],
    hint: 'Check `21 <= age <= 65 and defaults == 0` with parenthesized `or`/`and` conditions.',
  },
  {
    id: 'fa-c5-4',
    number: 20,
    chapter: 5,
    title: 'Single Non-Duplicate Finder (XOR)',
    topics: ['Bitwise XOR', 'O(1) Space'],
    difficulty: 'Hard',
    prompt:
      'Every number in `nums` appears twice except for ONE unique number. Write `single_number(nums)` using bitwise XOR (`^`) in O(n) time and O(1) extra space.',
    constraints: ['Use ^ operator', 'O(1) extra memory (no Counter/set)'],
    starterCode: `def single_number(nums):
    return 0
`,
    solutionCode: `def single_number(nums):
    acc = 0
    for n in nums:
        acc ^= n
    return acc`,
    testCases: [
      {
        name: 'Finds the unique element via XOR',
        testCode: `assert single_number([4, 1, 2, 1, 2]) == 4
assert single_number([99]) == 99`,
      },
    ],
    hint: 'Since `x ^ x == 0` and `x ^ 0 == x`, XORing all elements cancels pairs.',
  },

  // ================= CHAPTER 6 =================
  {
    id: 'fa-c6-1',
    number: 21,
    chapter: 6,
    title: 'Run-Length String Compressor',
    topics: ['Strings', 'Slicing', 'Loops'],
    difficulty: 'Hard',
    prompt:
      'Write `rle_encode(s)` that compresses consecutive repeated characters into `<char><count>` (e.g. `"aaabbc"` → `"a3b2c1"`, `""` → `""`). Also write `rle_decode(s)` that expands `"a3b2c1"` (including multi-digit counts like `"a12b1"`) back to the original string.',
    constraints: ['Handle empty string', 'Handle multi-digit counts in rle_decode'],
    starterCode: `def rle_encode(s):
    return ""

def rle_decode(s):
    return ""
`,
    solutionCode: `def rle_encode(s):
    if not s:
        return ""
    out = []
    cur, cnt = s[0], 1
    for ch in s[1:]:
        if ch == cur:
            cnt += 1
        else:
            out.append(f"{cur}{cnt}")
            cur, cnt = ch, 1
    out.append(f"{cur}{cnt}")
    return "".join(out)

def rle_decode(s):
    out = []
    i = 0
    while i < len(s):
        ch = s[i]
        i += 1
        j = i
        while j < len(s) and s[j].isdigit():
            j += 1
        out.append(ch * int(s[i:j]))
        i = j
    return "".join(out)`,
    testCases: [
      {
        name: 'Encodes and decodes including multi-digit counts',
        testCode: `assert rle_encode("aaabbc") == "a3b2c1"
assert rle_encode("") == ""
assert rle_decode("a12b2") == "a" * 12 + "bb"`,
      },
    ],
    hint: 'In `rle_decode`, scan consecutive `.isdigit()` characters after each letter.',
  },
  {
    id: 'fa-c6-2',
    number: 22,
    chapter: 6,
    title: 'URL Slug & Title Case Formatter',
    topics: ['Strings', 'Normalization', 'join'],
    difficulty: 'Hard',
    prompt:
      'Write `slugify(text)` that converts `text` into a clean URL slug: lowercase, keep only ASCII alphanumeric characters and spaces/hyphens (turning other punctuation into spaces), collapse runs of spaces/hyphens into a single `"-"`, and strip leading/trailing `"-"`.',
    constraints: ['"Hello, World! 2026" -> "hello-world-2026"', '"  Python--3.12!! " -> "python-3-12"'],
    starterCode: `def slugify(text):
    return ""
`,
    solutionCode: `def slugify(text):
    cleaned = "".join(ch.lower() if ch.isalnum() else " " for ch in text)
    return "-".join(cleaned.split())`,
    testCases: [
      {
        name: 'Produces clean hyphenated slugs',
        testCode: `assert slugify("Hello, World! 2026") == "hello-world-2026"
assert slugify("  Python--3.12!! ") == "python-3-12"`,
      },
    ],
    hint: 'Replace non-alphanumeric chars with spaces, then `"-".join(cleaned.split())`.',
  },
  {
    id: 'fa-c6-3',
    number: 23,
    chapter: 6,
    title: 'Aligned Financial Table Formatter (f-strings)',
    topics: ['f-strings', 'Formatting'],
    difficulty: 'Hard',
    prompt:
      'Write `format_ledger(rows)` where `rows` is a list of `(item, amount)` tuples. Return a multi-line string where each line formats `item` left-aligned in 12 chars and `amount` right-aligned in 10 chars with comma separators and 2 decimals (e.g. `"Laptop       55,000.00"`).',
    constraints: ['Use f-string alignment <12 and >10,.2f', 'Join lines with \\n'],
    starterCode: `def format_ledger(rows):
    return ""
`,
    solutionCode: `def format_ledger(rows):
    return "\\n".join(f"{item:<12}{amt:>10,.2f}" for item, amt in rows)`,
    testCases: [
      {
        name: 'Formats aligned columns with commas and 2 decimals',
        testCode: `out = format_ledger([("Laptop", 55000), ("Mouse", 499.5)])
assert out == "Laptop       55,000.00\\nMouse           499.50", f"Got {out!r}"`,
      },
    ],
    hint: 'Use `f"{item:<12}{amt:>10,.2f}"`.',
  },
  {
    id: 'fa-c6-4',
    number: 24,
    chapter: 6,
    title: 'Anagram Group Bucketing',
    topics: ['Strings', 'Sorting', 'Dicts'],
    difficulty: 'Hard',
    prompt:
      'Write `group_anagrams(words)` that groups words that are case-insensitive anagrams of each other. Return a list of sorted word lists, sorted by the first word of each group.',
    constraints: ['Ignore case when comparing anagrams', 'Preserve original word casing inside groups'],
    starterCode: `def group_anagrams(words):
    return []
`,
    solutionCode: `def group_anagrams(words):
    buckets = {}
    for w in words:
        key = "".join(sorted(w.lower()))
        buckets.setdefault(key, []).append(w)
    groups = [sorted(g) for g in buckets.values()]
    return sorted(groups, key=lambda g: g[0].lower())`,
    testCases: [
      {
        name: 'Groups anagrams cleanly',
        testCode: `res = group_anagrams(["Listen", "silent", "tea", "Eat", "ate", "dog"])
assert res == [["dog"], ["Eat", "ate", "tea"], ["Listen", "silent"]]`,
      },
    ],
    hint: 'Use `"".join(sorted(w.lower()))` as the dictionary key.',
  },
];
