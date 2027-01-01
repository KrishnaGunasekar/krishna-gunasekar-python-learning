import type { RoadmapChapter } from '../types/course';

export const ROADMAP_CHAPTERS: RoadmapChapter[] = [
  {
    number: 1,
    title: 'Python Overview & How It Runs',
    phase: 'Foundations',
    summary:
      'Build the right mental model from day one: why professionals choose Python, how .py files compile to bytecode and execute on the PVM, and how Python differs from compiled languages.',
    pdf1Topics: '1.1–1.7: History, Features, Python 3, Bytecode → PVM, Compiler vs Interpreter',
    pdf2Programs: 'Programs #1–#5 (Hello World, arithmetic, swap, circle area, simple interest)',
    interactiveVisualizers: [
      'Code-Readability & Ecosystem Explorer',
      'Animated .py → Bytecode → PVM → Output Pipeline',
      'Compiler vs Interpreter Race & Error Simulator',
    ],
    status: 'live',
    lessonsCount: 3,
  },
  {
    number: 2,
    title: 'Environment Setup & Tooling',
    phase: 'Foundations',
    summary:
      'Master the modern Python workspace: terminal navigation, Python REPL vs .py scripts, isolated virtual environments (venv), pip, and requirements.txt.',
    pdf1Topics: '2.1–2.10: Installing Python, VS Code, Terminal, REPL, venv, pip, requirements.txt',
    pdf2Programs: 'Environment verification & CLI scripts',
    interactiveVisualizers: [
      'Interactive Simulated Terminal (venv activation & pip install)',
      'Global Python vs Isolated venv Dependency Graph',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 3,
    title: 'Python Syntax Basics',
    phase: 'Foundations',
    summary:
      'Write clean, bug-free Python syntax: indentation as structure, variables, naming conventions (PEP 8), print/input I/O, and diagnosing common syntax errors.',
    pdf1Topics: '3.1–3.12: Comments, Indentation, Variables, Keywords, print(), input(), Syntax Errors',
    pdf2Programs: 'Programs #6–#15 (Celsius/Fahrenheit, BMI, type(), type conversion)',
    interactiveVisualizers: [
      'Indentation Block Highlighter',
      'Live Syntax Error Detective',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 4,
    title: 'Data Types & Memory Model',
    phase: 'Foundations',
    summary:
      'Understand the single most important Python concept for non-Python pros: everything is an object, variables are labels/references, and mutable vs immutable types behave differently.',
    pdf1Topics: '4.1–4.9: int, float, complex, str, bool, None, type(), Casting, Mutability & Memory',
    pdf2Programs: 'Programs #13–#14, #22–#30 (digit sum, Armstrong, binary, compound interest)',
    interactiveVisualizers: [
      'Object Reference & Heap Memory Inspector (a = b vs copy)',
      'Mutability Sandbox (int/str vs list)',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 5,
    title: 'Operators & Precedence',
    phase: 'Foundations',
    summary:
      'Go beyond basic math: floor division (//), modulo (%), chained comparisons, short-circuit logic, identity (is) vs equality (==), and operator precedence.',
    pdf1Topics: '5.1–5.8: Arithmetic, Comparison, Logical, Assignment, Membership, Identity, Bitwise, Precedence',
    pdf2Programs: 'Programs #7–#12, #19 (even/odd, leap year, divmod, prime check)',
    interactiveVisualizers: [
      'is vs == Memory Identity Diagram',
      'Expression Evaluation Tree Stepper',
    ],
    status: 'planned',
    lessonsCount: 2,
  },
  {
    number: 6,
    title: 'String Operations & Formatting',
    phase: 'Data & Flow',
    summary:
      'Slice, clean, transform, and format text like a data engineer using indexing, negative slicing, string methods, raw strings, and modern f-strings.',
    pdf1Topics: '6.1–6.9: Creation, Indexing, Slicing, Methods, f-strings, format(), Escape & Raw Strings',
    pdf2Programs: 'Programs #31–#45 (reverse, palindrome, vowels, anagram, pangram, f-string formatting)',
    interactiveVisualizers: [
      'Interactive Slice Ruler ([start:stop:step] & negative indices)',
      'f-string Live Format Playground',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 7,
    title: 'Control Flow & Pattern Matching',
    phase: 'Data & Flow',
    summary:
      'Control program decisions cleanly with if/elif/else, guard clauses, ternary expressions, truthy/falsy evaluation, and Python 3.10+ structural match-case.',
    pdf1Topics: '7.1–7.7: if/else/elif, Nested Conditions, Ternary, match-case, Truthy & Falsy',
    pdf2Programs: 'Programs #7, #9, #10, #149 (leap year, sign check, HTTP status match-case)',
    interactiveVisualizers: [
      'Decision Branch Flowchart Stepper',
      'Truthy / Falsy X-Ray Scanner',
    ],
    status: 'planned',
    lessonsCount: 2,
  },
  {
    number: 8,
    title: 'Loops, Iteration & Iterators',
    phase: 'Data & Flow',
    summary:
      'Iterate Pythonically without manual index counters using for, while, break/continue/else, range(), enumerate(), zip(), and the underlying Iterator Protocol.',
    pdf1Topics: '8.1–8.12: for, while, break/continue/pass, loop-else, range, enumerate, zip, StopIteration',
    pdf2Programs: 'Programs #16–#21, #75–#88, #153 (Fibonacci, FizzBuzz, patterns, accumulate, matrix transpose)',
    interactiveVisualizers: [
      'Step-by-Step Loop State & Pointer Animator',
      'zip() & enumerate() Pairing Visualizer',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 9,
    title: 'Core Data Structures & Collections',
    phase: 'Data & Flow',
    summary:
      'Choose the right container for speed and clarity: lists, shallow vs deep copy, tuples & unpacking, dicts, sets, comprehensions, and collections (Counter, defaultdict, deque).',
    pdf1Topics: '9.1–9.5: Lists, Tuples, Dicts, Sets, FrozenSets, Comprehensions, Shallow/Deep Copy, collections',
    pdf2Programs: 'Programs #46–#74, #141–#143 (dedup, chunking, dict merge |, invert, Counter, deque)',
    interactiveVisualizers: [
      'Shallow vs Deep Copy Reference Graph',
      'Hash Table Lookup (Dict/Set O(1) vs List O(n))',
      'Set Venn Diagram Explorer (| & - ^)',
    ],
    status: 'planned',
    lessonsCount: 4,
  },
  {
    number: 10,
    title: 'Functions & Clean Interfaces',
    phase: 'Functions & Architecture',
    summary:
      'Design reusable, self-documenting functions: positional vs keyword args, default parameter traps, *args/**kwargs packing, multiple returns, and docstrings.',
    pdf1Topics: '10.1–10.16: def, Parameters vs Arguments, Defaults, *args, **kwargs, Parameter Order, Docstrings',
    pdf2Programs: 'Programs #89–#93, #99–#100 (tax, stats, *args total, **kwargs profile, EMI, docstrings)',
    interactiveVisualizers: [
      'Argument Binding & *args/**kwargs Unpacker',
      'Mutable Default Argument Trap Visualizer',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 11,
    title: 'Advanced Functions & Recursion',
    phase: 'Functions & Architecture',
    summary:
      'Think functionally in Python: functions as first-class objects, lambdas, map/filter/reduce, recursion call stacks, closures, and classic algorithms.',
    pdf1Topics: '11.1–11.10: First-Class Functions, Lambda, map/filter/reduce, Recursion, Closures, Type Hints',
    pdf2Programs: 'Programs #94–#98, #102–#116 (binary search, quicksort, two-sum, balanced brackets, Hanoi)',
    interactiveVisualizers: [
      'Recursion Call Stack Animator (Factorial & Hanoi)',
      'Closure Backpack Visualizer',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 12,
    title: 'Scope, Namespaces & LEGB',
    phase: 'Functions & Architecture',
    summary:
      'Eliminate UnboundLocalError forever by visualizing how Python resolves names across Local, Enclosing, Global, and Built-in (LEGB) namespaces.',
    pdf1Topics: '12.1–12.13: Local, Global, Enclosing, Built-in, LEGB Rule, Shadowing, global/nonlocal',
    pdf2Programs: 'Program #101 (global vs local counter)',
    interactiveVisualizers: [
      'Interactive LEGB Concentric Scope Lookup Diagram',
      'Variable Shadowing & UnboundLocalError Debugger',
    ],
    status: 'planned',
    lessonsCount: 2,
  },
  {
    number: 13,
    title: 'Modules, Packages & Project Structure',
    phase: 'Functions & Architecture',
    summary:
      'Scale from single scripts to maintainable multi-file projects: import mechanics, sys.path, __name__ == "__main__", packages, relative imports, and avoiding circular imports.',
    pdf1Topics: '13.1–13.18: import styles, Stdlib, sys.path, __name__, __init__.py, Absolute/Relative, Circular Imports',
    pdf2Programs: 'Modular project refactoring labs',
    interactiveVisualizers: [
      'sys.path Module Search & __pycache__ Tracer',
      'Circular Import Deadlock Simulator',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 14,
    title: 'Object-Oriented Programming & Dunder Methods',
    phase: 'Object-Oriented Python',
    summary:
      'Model real-world business domains cleanly: classes vs instances, self, encapsulation, inheritance, duck typing, composition, and Pythonic dunder methods.',
    pdf1Topics: '14.1–14.3: Classes, __init__, self, Inheritance, Polymorphism, Duck Typing, Composition, Dunders',
    pdf2Programs: 'Programs #117–#128 (Account chaining, Inheritance, super(), Wallet, Operator Overloading)',
    interactiveVisualizers: [
      'Class Blueprint vs Instance Memory Map',
      'Method Resolution Order (MRO) & super() Tracer',
    ],
    status: 'planned',
    lessonsCount: 4,
  },
  {
    number: 15,
    title: 'Advanced OOP & Dataclasses',
    phase: 'Object-Oriented Python',
    summary:
      'Write modern, idiomatic Python classes using @property, @classmethod alternate constructors, @staticmethod, Abstract Base Classes, Mixins, and @dataclass.',
    pdf1Topics: '15.1–15.17: @classmethod, @staticmethod, @property, ABCs, Mixins, Metaclasses, @dataclass',
    pdf2Programs: 'Programs #125–#126, #129 (@property Temp, Date classmethod, @dataclass Product)',
    interactiveVisualizers: [
      'Method Type Comparator (Instance vs Class vs Static)',
      '@dataclass Boilerplate Generator & Frozen Inspector',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 16,
    title: 'File Handling, Formats & Error Management',
    phase: 'Production & Concurrency',
    summary:
      'Build resilient data pipelines: pathlib paths, context-managed file I/O, CSV/JSON/XML parsing, and structured try/except/else/finally with custom exceptions.',
    pdf1Topics: '16.1–16.3: open/with, pathlib, os, Encoding, try/except/else/finally, Custom Exceptions, CSV/JSON/XML',
    pdf2Programs: 'Programs #136–#137, #146, #152 (try/except/finally, LowBalance, json loads/dumps, file I/O)',
    interactiveVisualizers: [
      'try / except / else / finally Execution Flow Stepper',
      'In-Browser Virtual File System & JSON/CSV Inspector',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 17,
    title: 'Advanced Idioms: Decorators, Generators & Regex',
    phase: 'Production & Concurrency',
    summary:
      'Unlock senior-level Python expressiveness: decorators with functools.wraps, lazy generators (yield) for huge datasets, custom context managers, and regex.',
    pdf1Topics: '17.1–17.4: Decorators, wraps, Generators, yield/yield from, itertools, contextlib, re Module',
    pdf2Programs: 'Programs #130–#135, #138–#140, #144–#145 (lru_cache, @contextmanager, Count iter, regex)',
    interactiveVisualizers: [
      'Decorator Onion-Layer Wrapper Animator',
      'Generator yield Pause/Resume Coroutine Stepper',
      'Live Regex Match & Capture Group Highlighter',
    ],
    status: 'planned',
    lessonsCount: 4,
  },
  {
    number: 18,
    title: 'Concurrency: Threading, Multiprocessing & Asyncio',
    phase: 'Production & Concurrency',
    summary:
      'Choose the right concurrency model for I/O-bound vs CPU-bound workloads: threading & race conditions, multiprocessing, concurrent.futures, and asyncio event loops.',
    pdf1Topics: '18.1–18.4: Threading, Locks, Multiprocessing, Pools, ThreadPoolExecutor, asyncio, Event Loop, async with',
    pdf2Programs: 'Asyncio task gather & concurrency benchmark labs',
    interactiveVisualizers: [
      'Sync vs Threading vs Asyncio Event Loop Timeline',
      'Race Condition & Lock Synchronization Simulator',
    ],
    status: 'planned',
    lessonsCount: 3,
  },
  {
    number: 19,
    title: 'Production Engineering: Testing, Typing, Logging & SQLite',
    phase: 'Production & Concurrency',
    summary:
      'Bridge the gap from Python coder to production software engineer: write unit tests & mocks, enforce contracts with modern type hints, emit structured logs, and query SQLite safely.',
    pdf1Topics: 'Pro Track: unittest/pytest, unittest.mock, typing (|, TypedDict, Protocol), logging, sqlite3',
    pdf2Programs: 'Unit testing, MagicMock, parameterized SQLite & structured logging labs',
    interactiveVisualizers: [
      'Arrange -> Act -> Assert with Mocked API Pipeline',
      'Modern Python 3.10+ Type Hint Contracts',
      'Parameterized SQL (?) vs Injection Shield',
    ],
    status: 'live',
    lessonsCount: 2,
  },
];
