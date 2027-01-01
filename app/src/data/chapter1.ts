import type { CheatSheetItem, LabChallenge, Lesson, ParsonsPuzzleData } from '../types/course';

export const CHAPTER_1_LESSONS: Lesson[] = [
  {
    id: 'ch1-l1',
    slug: 'what-is-python',
    lessonNumber: 1,
    title: 'What Is Python & Why Professionals Use It',
    subtitle: 'From a 1991 side project to the universal language of automation, data, and AI.',
    duration: '8 min',
    level: 'Beginner',
    youWillLearn: [
      'Why Guido van Rossum designed Python for human readability first',
      'How Python compares side-by-side with verbose languages like Java',
      'What "dynamically typed" and "batteries included" mean in practice',
      'Why Python 3 is the only version you should learn today',
    ],
    steps: [
      {
        id: 1,
        shortTitle: 'Origin (1991)',
        tag: 'Context',
        title: 'Designed for humans first, machines second',
        body: [
          'In the late 1980s, Dutch programmer Guido van Rossum set out to create a language that was as easy to read as plain English. Python was first released in 1991 — and its name was inspired by the British comedy show "Monty Python\'s Flying Circus", not the snake.',
          'At the time, most popular languages forced you to write lots of technical symbols just to do simple tasks. Python\'s core rule ("Readability counts") means you spend your mental energy solving business problems instead of fighting punctuation.',
        ],
        analogy:
          'Think of Python like writing a recipe in plain English ("Heat pan, add 2 eggs") instead of writing chemical engineering formulas. Both get the meal cooked, but anyone on your team can read and update the recipe in seconds.',
        keyPoints: [
          'High-level: Python handles computer memory and hardware details automatically so you don’t have to.',
          'Cross-platform: The exact same `.py` file runs on Windows, macOS, and Linux without rewriting.',
          'Open-source: 100% free for personal and commercial projects.',
        ],
        commonMistake:
          'Beginners often worry they need to memorize every Python command up front. In reality, even senior engineers look up library functions daily — understanding the core mental models is what matters.',
        goodToKnow:
          'You can read Python\'s official design philosophy anytime by running `import this` in any Python environment — try it in the Lab below!',
        whatChanged: [
          { type: 'add', label: '1991 origin & readability goal' },
          { type: 'add', label: 'Cross-platform foundation' },
        ],
      },
      {
        id: 2,
        shortTitle: 'Clean syntax',
        tag: 'Comparison',
        title: 'Zero boilerplate: say what you mean',
        body: [
          'In traditional languages like Java or C++, even printing a single line of text requires wrapping it inside a class, a `main` function, curly braces `{ }`, and semicolons `;`. That extra scaffolding is called **boilerplate**.',
          'Python removes all of that ceremony. It uses clean indentation (4 spaces) to group code blocks and a simple newline to end each statement. For busy professionals — analysts, QA engineers, DevOps, product managers — this means you can automate a task in 5 lines instead of 25.',
        ],
        analogy:
          'Writing Java is like filling out a formal legal contract just to say "Hello." Writing Python is like sending a clear 1-line Slack message.',
        keyPoints: [
          'No curly braces `{ }` — indentation defines which lines belong together.',
          'No semicolons `;` needed at the end of lines.',
          'One line `print("Hello, World!")` is a complete, valid Python program.',
        ],
        commonMistake:
          'Don’t accidentally put extra spaces at the start of a top-level line! Because Python uses indentation for structure, a stray leading space causes an `IndentationError`.',
        codeSnippet: 'print("Hello, World!")',
        goodToKnow:
          'Toggle between Java and C++ inside the diagram on the left to see how much boilerplate Python eliminates for the exact same output.',
        whatChanged: [
          { type: 'add', label: 'Side-by-side syntax comparison' },
          { type: 'highlight', label: '1-line Python vs 5-line Java' },
        ],
      },
      {
        id: 3,
        shortTitle: 'Dynamic types',
        tag: 'Core Feature',
        title: 'Dynamically typed — no manual type declarations',
        body: [
          'In statically typed languages (like C, C++, or Java), you must declare the exact data type of every variable before you use it: `int revenue = 50000;`.',
          'In Python, you simply write `revenue = 50000`. Python automatically inspects the value on the right-hand side (`50000`) and tags it as an integer (`int`) at runtime. Assign `0.18` and it becomes a `float`; assign `"Analytics"` and it becomes a `str` (string of text).',
        ],
        analogy:
          'A variable in Python is like a sticky-note label (`revenue`) placed on a box (`50000`). The box itself knows whether it holds a whole number, decimal, or text — you don’t have to engrave the box type onto the sticky note.',
        keyPoints: [
          '`int` = whole numbers (`50000`, `-8`)',
          '`float` = decimals (`0.18`, `98.6`)',
          '`str` = text inside quotes (`"Analytics"`)',
          '`bool` = `True` or `False` (capital T and F!)',
        ],
        commonMistake:
          'Writing `true` or `false` in lowercase causes a `NameError` — in Python, booleans are always capitalized: `True` and `False`.',
        codeSnippet: 'revenue = 50000\nmargin = 0.18\nteam = "Analytics"',
        predictQuiz: {
          question: 'What will type(50000 / 2).__name__ return in Python 3?',
          code: 'result = 50000 / 2\nprint(type(result).__name__)',
          options: ['int', 'float', 'str'],
          correctIndex: 1,
          explanation: 'In Python 3, single-slash division (/) ALWAYS produces a float (25000.0), even when dividing evenly!',
        },
        goodToKnow:
          'Dynamically typed does NOT mean "untyped"! Every value in Python still has a strict type — you can inspect it anytime with `type(value)`.',
        whatChanged: [
          { type: 'add', label: 'Automatic runtime type tagging' },
          { type: 'update', label: 'Variables bind directly to values' },
        ],
      },
      {
        id: 4,
        shortTitle: 'Batteries included',
        tag: 'Ecosystem',
        title: 'Standard library + massive ecosystem',
        body: [
          'Python is famous for its **"batteries included"** philosophy. Right after installing Python, you already have built-in modules for math (`math`), dates (`datetime`), spreadsheets (`csv`), web APIs (`json`, `urllib`), databases (`sqlite3`), and pattern matching (`re`).',
          'On top of that, the Python Package Index (PyPI) hosts over 500,000 free community libraries — which is why one single language powers Data Analytics (`Pandas`), AI/ML (`PyTorch`), Web Backends (`FastAPI`, `Django`), and QA/Automation (`Playwright`).',
        ],
        keyPoints: [
          'Standard Library: Built-in tools available immediately with `import module_name`.',
          'Third-Party Ecosystem: Install specialized tools in seconds using `pip install <package>`.',
        ],
        goodToKnow:
          'Because one language covers scripting, APIs, data, and AI, learning Python unlocks multiple career tracks without switching syntax.',
        whatChanged: [
          { type: 'add', label: '4 industry pillars connected' },
          { type: 'highlight', label: 'Standard library + external packages' },
        ],
      },
      {
        id: 5,
        shortTitle: 'Python 3',
        tag: 'Version Rule',
        title: 'Always use Python 3 (Python 2 is retired)',
        body: [
          'Python has two major eras: **Python 2** (released in 2000) and **Python 3** (released in 2008). Python 2 officially reached End-of-Life in 2020 and no longer receives security fixes or library updates.',
          'Always use **Python 3** (3.10, 3.11, 3.12, or newer). On your computer\'s terminal, check your version with `python --version` (Windows) or `python3 --version` (macOS/Linux).',
        ],
        commonMistake:
          'If you search old tutorials online and see `print "Hello"` without parentheses, that is legacy Python 2 syntax — in Python 3, `print("Hello")` always requires parentheses `()`.',
        codeSnippet: 'import sys\nprint(sys.version)',
        goodToKnow:
          'This interactive website runs real Python 3.12 directly inside your browser using WebAssembly (Pyodide) — nothing to install right now!',
        whatChanged: [
          { type: 'highlight', label: 'Python 3.x active standard' },
          { type: 'update', label: 'Python 2 marked legacy/retired' },
        ],
      },
    ],
    presets: [
      {
        id: 'hello',
        label: '1. Hello & Math',
        note: 'From Cookbook #1 & #2: print() outputs text, and the last expression in a cell displays its value.',
        code: `# Program #1 & #2: First Python output & arithmetic
print("Hello, World!")

a, b = 15, 27
print("Sum:", a + b)
a + b`,
      },
      {
        id: 'interest',
        label: '2. Business Math',
        note: 'From Cookbook #5 & #30: Simple & Compound Interest in 3 readable lines.',
        code: `# Program #5 & #30: Simple vs Compound Interest
principal = 100000
rate = 0.08
years = 5

simple = principal * (1 + rate * years)
compound = round(principal * (1 + rate) ** years, 2)

print(f"Simple Interest Total:   {simple:,.2f}")
print(f"Compound Interest Total: {compound:,.2f}")`,
      },
      {
        id: 'types',
        label: '3. Dynamic Types',
        note: 'From Cookbook #13: Inspecting Python’s built-in types at runtime with type().',
        code: `# Program #13: Inspecting dynamic types
values = (10, 2.5, "Analytics", True, None)
for v in values:
    print(f"{repr(v):12} -> {type(v).__name__}")`,
      },
    ],
    challenge: {
      title: 'Try It: Quarterly Revenue Summary',
      prompt:
        'Create two variables: `q1_revenue = 125000` and `growth_rate = 0.12`. Compute `q2_revenue` by increasing `q1_revenue` by `growth_rate`, round it to 2 decimal places, and print a message.',
      starterCode: `# Define q1_revenue and growth_rate below
q1_revenue = 125000
growth_rate = 0.12

# Calculate q2_revenue = ...
q2_revenue = 0

print("Projected Q2:", q2_revenue)
`,
      solutionCode: `q1_revenue = 125000
growth_rate = 0.12
q2_revenue = round(q1_revenue * (1 + growth_rate), 2)
print("Projected Q2:", q2_revenue)`,
      testCode: `
assert 'q1_revenue' in globals(), "Keep the variable q1_revenue"
assert 'q2_revenue' in globals(), "Create the variable q2_revenue"
assert q2_revenue == 140000.0 or q2_revenue == 140000, f"Expected 140000.0, got {q2_revenue}"
`,
      hint: 'Multiply q1_revenue by (1 + growth_rate) and wrap with round(..., 2).',
    },
  },
  {
    id: 'ch1-l2',
    slug: 'how-python-runs',
    lessonNumber: 2,
    title: 'How Python Code Actually Runs',
    subtitle: 'Trace a .py file step by step: source code → bytecode → Python Virtual Machine → output.',
    duration: '10 min',
    level: 'Beginner',
    youWillLearn: [
      'What actually happens under the hood when you run a .py file',
      'Why Python silently compiles your code to Bytecode (.pyc) first',
      'How the Python Virtual Machine (PVM) executes instructions top-to-bottom',
      'How variables point to typed objects in memory at runtime',
    ],
    steps: [
      {
        id: 1,
        shortTitle: 'Source (.py)',
        tag: 'Input',
        title: 'Step 1: You write human-readable .py source code',
        body: [
          'Everything starts with a plain text file saved with a `.py` extension — for example, `report.py` or `main.py`. Inside, you write Python commands like `price = 500` and `print(price + tax)`.',
          'Your computer\'s CPU only understands raw binary (`1`s and `0`s) — it cannot read English words like `print`. So Python runs your `.py` file through a 4-stage pipeline to turn your text into live output.',
        ],
        analogy:
          'Your `.py` file is like sheet music written for a human musician. Before sound comes out of the speakers, someone (the Python runtime) has to read the notes and play them on the instrument.',
        keyPoints: [
          'Source code is just plain text — you can open `.py` files in VS Code or any text editor.',
          'Python executes statements from top to bottom unless a loop, condition, or function changes the path.',
        ],
        commonMistake:
          'Never name your file after a built-in module like `math.py`, `random.py`, or `sys.py` — Python checks your current folder first and will import your file instead of the real standard library!',
        codeSnippet: 'price = 500\ntax = price * 0.18\nprint(price + tax)',
        goodToKnow:
          'Use descriptive lowercase names with underscores (`snake_case`), like `invoice_calc.py` or `data_cleaner.py`.',
        whatChanged: [
          { type: 'add', label: 'Source file report.py' },
          { type: 'highlight', label: 'Human-readable text' },
        ],
      },
      {
        id: 2,
        shortTitle: 'Syntax check',
        tag: 'Parser',
        title: 'Step 2: Lexer & Parser check grammar before running',
        body: [
          'Before a single line executes, Python\'s **Lexer** breaks your text into tokens (`price`, `=`, `500`), and the **Parser** checks that your grammar follows Python\'s rules — matching quotes, colons `:`, parentheses `()`, and indentation.',
          'If everything is grammatically valid, Python builds an **Abstract Syntax Tree (AST)** — a structured map of what your program wants to do.',
        ],
        analogy:
          'Think of the Parser like a spell-and-grammar checker before a book goes to print. If you forgot to close a quotation mark on page 3, the printer stops before printing page 1.',
        keyPoints: [
          'SyntaxError happens BEFORE Line 1 ever executes.',
          'AST turns flat text into a tree of operations (`Assign`, `Multiply`, `Call`).',
        ],
        predictQuiz: {
          question: 'If Line 1 is valid print("Hi") and Line 3 has a missing quote print("Bye), what happens?',
          options: [
            'Line 1 prints "Hi", then Line 3 fails',
            'Nothing runs — SyntaxError stops the script before Line 1',
            'Python skips Line 3 automatically',
          ],
          correctIndex: 1,
          explanation: 'The Parser checks the entire file BEFORE execution begins, so a SyntaxError prevents Line 1 from running.',
        },
        goodToKnow:
          'Because syntax is checked up front, fixing a `SyntaxError` is always your first step before debugging logic.',
        whatChanged: [
          { type: 'add', label: 'Parser & syntax validation' },
          { type: 'highlight', label: 'Tokens → Syntax Tree' },
        ],
      },
      {
        id: 3,
        shortTitle: 'Bytecode',
        tag: 'Compilation',
        title: 'Step 3: Python compiles source into Bytecode',
        body: [
          'Surprise for many beginners: Python DOES have a compile step! It translates your Syntax Tree into compact, low-level instructions called **Bytecode** (for example, `LOAD_CONST 500`, `STORE_NAME price`).',
          'When you import a module, Python saves this bytecode inside a `__pycache__` folder as `.pyc` files so your program starts much faster next time.',
        ],
        analogy:
          'Bytecode is like shorthand notes for a fast reader: shorter and quicker to process than full English sentences, yet still readable on any computer (Windows, Mac, or Linux).',
        keyPoints: [
          'Bytecode is platform-independent — it is NOT tied to Intel, Apple Silicon, or Windows.',
          'You can safely delete `__pycache__` anytime; Python regenerates it automatically.',
        ],
        goodToKnow:
          'You can inspect Python\'s real bytecode for any function using the built-in `dis` module — try Preset #2 in the Lab below!',
        whatChanged: [
          { type: 'add', label: 'Bytecode (.pyc) generated' },
          { type: 'highlight', label: 'LOAD_CONST / STORE_NAME' },
        ],
      },
      {
        id: 4,
        shortTitle: 'PVM loop',
        tag: 'Execution',
        title: 'Step 4: The Python Virtual Machine (PVM) runs bytecode',
        body: [
          'The **Python Virtual Machine (PVM)** is the runtime engine that actually runs your code. It reads bytecode instructions one by one, in order, and asks your CPU & OS to carry them out.',
          'Think of the PVM as the universal adapter sitting between Python bytecode and your hardware — which is why the same Python script works identically on your laptop and a Linux cloud server.',
        ],
        keyPoints: [
          'When people say "Python is interpreted," they mean the PVM stepping through bytecode instruction by instruction.',
          'The PVM uses an internal evaluation stack to pass values between operations.',
        ],
        goodToKnow:
          'CPython (written in C) is the standard PVM used by 99% of Python developers — and WebAssembly CPython (Pyodide) powers this website!',
        whatChanged: [
          { type: 'add', label: 'PVM stack-based execution loop' },
          { type: 'update', label: 'Bytecode → CPU instructions' },
        ],
      },
      {
        id: 5,
        shortTitle: 'Heap memory',
        tag: 'Runtime',
        title: 'Step 5: Objects are created & typed in memory',
        body: [
          'As the PVM executes `price = 500` and `tax = price * 0.18`, it creates real objects in **Heap Memory** (`500` as an `int`, `90.0` as a `float`) and attaches variable names to them.',
          'Unlike C where you must manually free memory, Python\'s built-in **Garbage Collector** automatically cleans up objects when no variable points to them anymore.',
        ],
        analogy:
          'Heap memory is like a warehouse where every item (`500`, `"Asha"`) is stored in a labeled crate, and Python\'s garbage collector automatically recycles empty crates you no longer reference.',
        goodToKnow:
          'Because types live on the objects themselves (not locked to variable names), Python stays flexible and expressive.',
        whatChanged: [
          { type: 'add', label: 'Heap objects: 500 (int), 90.0 (float)' },
          { type: 'highlight', label: 'Dynamic name binding' },
        ],
      },
      {
        id: 6,
        shortTitle: 'Output',
        tag: 'Result',
        title: 'Step 6: Results stream to Standard Output',
        body: [
          'Finally, `print(price + tax)` sends `590.0` to **Standard Output (`stdout`)** — which appears in your terminal, VS Code output panel, Jupyter notebook cell, or this Lab\'s console.',
          'Remember the complete 4-step journey: **Source Code (`.py`) → Bytecode (`.pyc`) → Python Virtual Machine (PVM) → Output**.',
        ],
        commonMistake:
          'Forgetting `print()` inside a `.py` script means Python still computes `price + tax`, but nothing appears on your terminal! (Interactive notebooks/REPL auto-display the last line, `.py` files do not.)',
        goodToKnow:
          'You can also redirect `stdout` into a log file or capture it in tests — we\'ll use that in Chapter 19!',
        whatChanged: [
          { type: 'add', label: 'stdout: 590.0' },
          { type: 'highlight', label: 'Complete pipeline active' },
        ],
      },
    ],
    presets: [
      {
        id: 'top-to-bottom',
        label: '1. Top-to-Bottom Flow',
        note: 'Watch how Python executes line by line from top to bottom and updates variables as it goes.',
        code: `step = 1
print("Step", step, "-> Initialize")

price = 500
tax = price * 0.18
total = price + tax

step = 2
print("Step", step, "-> Final Total:", total)`,
      },
      {
        id: 'disassemble',
        label: '2. Inspect Real Bytecode!',
        note: 'Use Python’s built-in dis module to see the actual Bytecode instructions the PVM executes.',
        code: `import dis

def calc_total(price):
    tax = price * 0.18
    return price + tax

print("Result:", calc_total(500))
print("\\n--- Real Python Bytecode ---")
dis.dis(calc_total)`,
      },
      {
        id: 'swap',
        label: '3. Tuple Swap',
        note: 'From Cookbook #3: Python’s clean one-line variable swap.',
        code: `# Program #3: Swap two variables without a temp variable
x, y = 5, 9
print("Before:", x, y)

x, y = y, x
print("After: ", x, y)`,
      },
    ],
    challenge: {
      title: 'Try It: Step-by-Step Swap & Total',
      prompt:
        'Given `a = 10` and `b = 25`, swap their values in one line so `a` becomes `25` and `b` becomes `10`. Then compute `difference = a - b` and print it.',
      starterCode: `a = 10
b = 25

# Swap a and b on the next line


difference = a - b
print("a:", a, "b:", b, "difference:", difference)
`,
      solutionCode: `a = 10
b = 25
a, b = b, a
difference = a - b
print("a:", a, "b:", b, "difference:", difference)`,
      testCode: `
assert a == 25 and b == 10, f"Expected a=25, b=10, got a={a}, b={b}"
assert difference == 15, f"Expected difference=15, got {difference}"
`,
      hint: 'In Python you can write: a, b = b, a',
    },
  },
  {
    id: 'ch1-l3',
    slug: 'compiler-vs-interpreter',
    lessonNumber: 3,
    title: 'Compiler vs. Interpreter (And Where Python Sits)',
    subtitle: 'See why C/Go catch errors before running, while Python runs immediately line by line.',
    duration: '7 min',
    level: 'Beginner',
    youWillLearn: [
      'The core difference between a Compiler (C, C++, Go, Rust) and an Interpreter (Python)',
      'Why compiled programs run faster, while interpreted programs are faster to write & iterate',
      'What happens when a bug is hiding on Line 3 in both models',
      'When professionals choose Python vs. a compiled language',
    ],
    steps: [
      {
        id: 1,
        shortTitle: 'Two paths',
        tag: 'Overview',
        title: 'Two ways to translate code for the CPU',
        body: [
          'Your computer\'s processor (CPU) only understands raw binary instructions — patterns of `1`s and `0`s called **machine code**. Human-readable languages like Python, C, or Go must be translated into machine code before the CPU can act on them.',
          'There are two classic ways to do this translation: **Ahead-of-time Compiling** (translate the entire program first, then run it) vs. **Interpreting** (translate and execute instructions on the fly as the program runs).',
        ],
        analogy:
          'Imagine giving a speech in English to a French audience. A **Compiler** is like translating the entire speech into a printed French book days before the event. An **Interpreter** is like a live simultaneous translator sitting next to you, translating sentence by sentence as you speak.',
        keyPoints: [
          'Compiled languages (C, C++, Go, Rust) produce a standalone `.exe` / binary file before running.',
          'Interpreted languages (Python, JavaScript, Ruby) run your code directly through a runtime engine.',
          'Python actually blends both: it quickly compiles to compact Bytecode, then the PVM interprets it.',
        ],
        goodToKnow:
          'You can switch between "Happy Path" and "Bug on Line 3" inside the diagram on the left to watch how both models react when a mistake is hiding in your code.',
        whatChanged: [
          { type: 'add', label: 'Compiled vs Interpreted lanes' },
          { type: 'add', label: 'Scenario mode toggle' },
        ],
      },
      {
        id: 2,
        shortTitle: 'Ahead-of-time',
        tag: 'Compiler',
        title: 'Compiler: Translate everything before running',
        body: [
          'When you build a C, C++, Go, or Rust program, the **Compiler** reads your entire codebase from top to bottom, checks every variable type and grammar rule, and converts everything into a native executable binary.',
          'Because that heavy translation work is already finished before you launch the app, the CPU executes the binary directly at maximum hardware speed.',
        ],
        keyPoints: [
          'Pros: Blazing fast execution speed; catches type & syntax bugs before anyone runs the app.',
          'Cons: You wait for a build/compile step after every edit, and the binary is tied to one OS/CPU (Windows `.exe` won\'t run on macOS).',
        ],
        goodToKnow:
          'If you\'ve ever downloaded an installer or `.exe` app where you don\'t see the source code, you are running a pre-compiled binary.',
        whatChanged: [
          { type: 'highlight', label: 'Compiler builds native binary' },
          { type: 'add', label: 'Fast direct CPU execution' },
        ],
      },
      {
        id: 3,
        shortTitle: 'Line-by-line',
        tag: 'Interpreter',
        title: 'Python: Bytecode + PVM executes immediately',
        body: [
          'With Python, there is no slow manual build step. You save your `.py` file, press Run, and the Python Virtual Machine (PVM) begins executing your instructions top-to-bottom right away.',
          'This tight feedback loop is why data scientists, AI researchers, and automation engineers love Python: you can test an idea, inspect the output, tweak a line, and re-run in under a second.',
        ],
        commonMistake:
          'People often hear "Python is slower than C++" and think Python can\'t handle big data. In reality, libraries like NumPy, Pandas, and PyTorch do their heavy math in compiled C/C++ under the hood — giving you Python simplicity WITH C speed!',
        goodToKnow:
          'Think of Python as the "orchestrator" language: easy to write at the top, backed by ultra-fast C engines underneath.',
        whatChanged: [
          { type: 'highlight', label: 'PVM executes line by line' },
          { type: 'add', label: 'Instant feedback loop' },
        ],
      },
      {
        id: 4,
        shortTitle: 'Error timing',
        tag: 'Key Difference',
        title: 'When do errors appear? (Try the Bug Mode!)',
        body: [
          'Suppose your 3-line program prints two status messages on Lines 1 and 2, and has a bug (`10 / 0` or adding text to a number) on Line 3.',
          'A **Compiler** checks the whole program up front and refuses to create an executable — so **0 lines run**. In **Python**, Lines 1 and 2 actually execute and print to your screen, and the script only crashes with a **Runtime Error** when it reaches Line 3!',
        ],
        commonMistake:
          'Because Python only discovers runtime errors when a line actually executes, an unvisited `if` branch can hide a bug for months until a user triggers it — which is why writing unit tests (covered in Chapter 19!) is essential.',
        codeSnippet: 'print("Line 1: Connecting...")\nprint("Line 2: Loading data...")\nprint(10 / 0)  # Fails here at runtime!',
        predictQuiz: {
          question: 'In Python, when this 3-line script runs, what appears in the output?',
          code: 'print("Line 1")\nprint("Line 2")\nprint(10 / 0)',
          options: [
            'Nothing — Python refuses to run any line',
            'Line 1 and Line 2 print, then ZeroDivisionError on Line 3',
            'Only ZeroDivisionError appears',
          ],
          correctIndex: 1,
          explanation: 'Because Python executes bytecode top-to-bottom at runtime, Lines 1 and 2 succeed before Line 3 hits ZeroDivisionError.',
        },
        goodToKnow:
          'Syntax errors (missing quotes/colons) are caught BEFORE Line 1; Runtime errors (`ZeroDivisionError`, `TypeError`) happen AT the failing line.',
        whatChanged: [
          { type: 'update', label: 'Line 1 & 2 succeed before Line 3 fails' },
          { type: 'highlight', label: 'Runtime vs Compile-time error' },
        ],
      },
      {
        id: 5,
        shortTitle: 'When to use',
        tag: 'Takeaway',
        title: 'Why professionals choose Python',
        body: [
          'In modern engineering, choosing a language is about optimizing **total time** — not just CPU milliseconds. If a C++ program runs in 0.1s but takes 3 days to write, while a Python script runs in 0.8s and takes 20 minutes to write, Python wins for 90% of business problems.',
          'Use C++/Rust for game engines, OS kernels, or high-frequency trading. Use **Python** for Data Analytics, AI/ML, Backend APIs, DevOps Automation, and rapid product development.',
        ],
        keyPoints: [
          'Developer speed: Write and ship features 3–5x faster.',
          'Readability: Non-engineers (analysts, QA, PMs) can read and review Python code.',
          'Universal glue: Connects easily to SQL databases, REST APIs, Excel, and cloud SDKs.',
        ],
        goodToKnow:
          'You\'ve completed Chapter 1! Use the Live Python 3 Lab below to watch a real runtime error happen on Line 3, then fix it in the Challenge.',
        whatChanged: [
          { type: 'highlight', label: 'Decision matrix complete' },
        ],
      },
    ],
    presets: [
      {
        id: 'runtime-error',
        label: '1. Watch Runtime Error',
        note: 'Run this as-is first! Notice that Lines 1 and 2 print BEFORE Line 3 raises ZeroDivisionError.',
        code: `print("Line 1: Starting report...")
print("Line 2: Fetching 100 rows...")
# Line 3 crashes at runtime:
average = 100 / 0
print("Line 4: Done!")`,
      },
      {
        id: 'syntax-vs-runtime',
        label: '2. Divmod & Types',
        note: 'From Cookbook #11 & #14: Built-in helpers divmod() and safe type conversion.',
        code: `# Program #11 & #14: Quotient/remainder & type conversion
q, r = divmod(53, 12)
print(f"53 divided by 12 = {q} remainder {r}")

total = int("42") + float("3.5")
print("Converted sum:", total)`,
      },
    ],
    challenge: {
      title: 'Try It: Fix the Runtime Error on Line 3',
      prompt:
        'The script below crashes on Line 3 with a `TypeError` because you cannot add a string `"500"` to an integer `100`. Fix Line 3 using `int()` so `total` equals `600`.',
      starterCode: `print("Line 1: Reading invoice...")
amount_text = "500"
bonus = 100

# Fix the line below so it adds two numbers:
total = amount_text + bonus

print("Line 4: Total =", total)
`,
      solutionCode: `print("Line 1: Reading invoice...")
amount_text = "500"
bonus = 100
total = int(amount_text) + bonus
print("Line 4: Total =", total)`,
      testCode: `
assert total == 600, f"Expected total=600, got {total}"
`,
      hint: 'Wrap amount_text with int(amount_text) before adding bonus.',
    },
  },
];

export const CHAPTER_1_PARSONS: ParsonsPuzzleData = {
  id: 'ch1-parsons',
  title: 'Warmup Puzzle: Order the Execution Pipeline',
  prompt:
    'Python executes top-to-bottom. Arrange these 4 lines in the exact order so `final_price` is computed and printed without a NameError.',
  correctLines: [
    'base_price = 1200',
    'discount = base_price * 0.15',
    'final_price = round(base_price - discount, 2)',
    'print(f"Final Price: {final_price}")',
  ],
  hint: 'You must define base_price before computing discount, and compute final_price before printing it.',
};

export const CHAPTER_1_BOSS: LabChallenge = {
  title: 'Chapter 1 Boss Challenge: Invoice & Split Calculator',
  prompt:
    'A client invoice is `subtotal = 2450` with `tax_rate = 0.18`. Compute `total = round(subtotal * (1 + tax_rate), 2)`. Also split `total` across `3` equal installments using `divmod(int(total), 3)` into `installment` and `remainder`. Print a clean summary.',
  starterCode: `subtotal = 2450
tax_rate = 0.18

# 1. Calculate total rounded to 2 decimal places
total = 0

# 2. Split int(total) across 3 installments using divmod
installment, remainder = 0, 0

print(f"Total: {total} | 3x {installment} + {remainder} remainder")
`,
  solutionCode: `subtotal = 2450
tax_rate = 0.18
total = round(subtotal * (1 + tax_rate), 2)
installment, remainder = divmod(int(total), 3)
print(f"Total: {total} | 3x {installment} + {remainder} remainder")`,
  testCode: `
assert total == 2891.0 or total == 2891, f"Expected total=2891.0, got {total}"
assert installment == 963 and remainder == 2, f"Expected installment=963, remainder=2, got {installment}, {remainder}"
`,
  hint: 'Use round(subtotal * (1 + tax_rate), 2) and divmod(int(total), 3).',
};

export const CHAPTER_1_CHEATSHEET: CheatSheetItem[] = [
  {
    id: 'cs-print',
    category: 'Basics',
    title: 'Output & f-strings',
    snippet: 'name = "Asha"\nprint(f"{name} scored {92.456:.1f}%")',
    note: 'Use print() to display output; f-strings format variables cleanly.',
  },
  {
    id: 'cs-types',
    category: 'Types',
    title: 'Check & Convert Types',
    snippet: 'type(42).__name__   # "int"\nint("42") + float("3.5")  # 45.5',
    note: 'Variables are dynamically typed; values always carry their type.',
  },
  {
    id: 'cs-swap',
    category: 'Idioms',
    title: 'One-Line Swap & Divmod',
    snippet: 'x, y = y, x\nq, r = divmod(53, 12)  # (4, 5)',
    note: 'Tuple unpacking swaps variables without a temp variable.',
  },
  {
    id: 'cs-pvm',
    category: 'Under the Hood',
    title: 'Execution Pipeline',
    snippet: 'Source (.py) -> Parser/AST -> Bytecode (.pyc) -> PVM -> Output',
    note: 'Inspect real bytecode anytime with: import dis; dis.dis(fn)',
  },
  {
    id: 'cs-errors',
    category: 'Debugging',
    title: 'SyntaxError vs Runtime Error',
    snippet: '# SyntaxError: caught before line 1 runs\n# ZeroDivisionError / TypeError: caught when line executes',
    note: 'Python validates grammar up front, then runs line-by-line.',
  },
];
