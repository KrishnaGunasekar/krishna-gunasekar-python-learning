import type { ChapterData } from '../../types/course';

export const PHASE_1_CHAPTERS: ChapterData[] = [
  {
    number: 2,
    title: 'Environment Setup & Tooling',
    phase: 'Foundations',
    cheatSheet: [
      {
        id: 'ch2-venv',
        chapter: 2,
        category: 'Tooling',
        title: 'Create & Activate Virtual Environment',
        snippet: 'python -m venv .venv\n# Windows: .venv\\Scripts\\activate\n# macOS/Linux: source .venv/bin/activate',
        note: 'Isolates project dependencies so packages never conflict across projects.',
      },
      {
        id: 'ch2-pip',
        chapter: 2,
        category: 'Tooling',
        title: 'Install & Freeze Dependencies',
        snippet: 'pip install requests\npip freeze > requirements.txt\npip install -r requirements.txt',
        note: 'Share requirements.txt so teammates reproduce your exact environment.',
      },
    ],
    lessons: [
      {
        id: 'ch2-l1',
        slug: 'repl-vs-scripts',
        lessonNumber: 1,
        title: 'Python REPL vs .py Scripts',
        subtitle: 'Know when to test ideas interactively vs save reusable .py automation scripts.',
        duration: '6 min',
        level: 'Beginner',
        youWillLearn: [
          'How the interactive Python REPL (>>>) gives instant feedback',
          'Why saving .py files is essential for repeatable work',
          'Why you should never name files math.py, random.py, or sys.py',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'REPL Mode',
            tag: 'Interactive',
            title: 'The Python REPL: Read → Eval → Print → Loop',
            body: [
              'Typing `python` in your terminal opens the **REPL** (Read–Eval–Print Loop), marked by the `>>>` prompt. Every expression you type runs immediately and displays its result.',
              'Professionals use the REPL as an instant scratchpad: to test a math formula, check what a string method returns, or inspect a library function before writing it into a script.',
            ],
            analogy:
              'The REPL is like having a live conversation with Python ("Hey Python, what is 15 * 1.18?" → "17.7"). A `.py` file is like writing a formal email you can send again and again.',
            keyPoints: [
              'Read: Takes your single line of Python.',
              'Eval & Print: Computes the answer and shows it right away (no `print()` needed!).',
              'Type `exit()` or press `Ctrl+Z` (Windows) / `Ctrl+D` (Mac/Linux) to leave the REPL.',
            ],
            visual: {
              mode: 'pipeline',
              caption: 'Inside the Python REPL loop',
              items: [
                { label: 'Read', value: '>>> 15 * 1.18', sub: 'Your input', tone: 'blue' },
                { label: 'Eval', value: '17.7', sub: 'PVM computes', tone: 'amber' },
                { label: 'Print', value: '17.7', sub: 'Shown on screen', tone: 'green' },
                { label: 'Loop', value: '>>> _', sub: 'Ready for next', tone: 'purple' },
              ],
            },
            goodToKnow: 'In the REPL, the underscore `_` holds the result of your previous expression!',
            whatChanged: [{ type: 'add', label: 'REPL 4-stage cycle' }],
          },
          {
            id: 2,
            shortTitle: '.py Scripts',
            tag: 'Files',
            title: 'Saving repeatable workflows in .py files',
            body: [
              'Anything you type in the REPL vanishes the moment you close the terminal. For repeatable work (automated reports, web APIs, data pipelines), save your code in a `.py` file and run `python report.py`.',
              'One critical beginner trap: never name your script after a standard Python module like `math.py`, `random.py`, or `json.py`. Python checks your current folder FIRST before checking the built-in library!',
            ],
            commonMistake:
              'If you create `random.py` in your folder and write `import random; random.randint(1, 10)`, Python imports YOUR empty file and crashes with `AttributeError: module "random" has no attribute "randint"`.',
            visual: {
              mode: 'comparison',
              leftTitle: 'Bad File Names (Shadowing Trap)',
              leftCode: 'math.py\nrandom.py\nsys.py',
              leftNote: 'Breaks `import math` in your own folder',
              rightTitle: 'Professional File Names',
              rightCode: 'invoice_calc.py\ncustomer_etl.py\nrun_report.py',
              rightNote: 'Clear, descriptive, snake_case',
            },
            predictQuiz: {
              question: 'If you create a file named `math.py` in your folder and run `import math; print(math.pi)`, what happens?',
              options: [
                'It prints 3.14159...',
                'Python imports YOUR math.py instead of the built-in module',
                'Python deletes your file',
              ],
              correctIndex: 1,
              explanation: 'Python searches the current directory before the standard library, so `math.py` shadows the built-in `math` module!',
            },
            goodToKnow: 'Always use lowercase_with_underscores (snake_case) for Python filenames.',
            whatChanged: [{ type: 'highlight', label: 'Module shadowing rule' }],
          },
        ],
        presets: [
          {
            id: 'sys-check',
            label: '1. Inspect Environment',
            note: 'Inspect Python version and platform right from code.',
            code: `import sys, platform\nprint("Python:", sys.version.split()[0])\nprint("Platform:", platform.system())`,
          },
        ],
        challenge: {
          title: 'Try It: Environment Info Formatter',
          prompt: 'Import `sys` and store the major.minor version string (e.g. `"3.12"`) in `ver_str` using `sys.version_info.major` and `sys.version_info.minor`.',
          starterCode: `import sys\n\n# Format as "major.minor", e.g., "3.12"\nver_str = ""\nprint("Active Python:", ver_str)\n`,
          solutionCode: `import sys\nver_str = f"{sys.version_info.major}.{sys.version_info.minor}"\nprint("Active Python:", ver_str)`,
          testCode: `import sys\nassert ver_str == f"{sys.version_info.major}.{sys.version_info.minor}", f"Got {ver_str}"`,
          hint: 'Use an f-string: f"{sys.version_info.major}.{sys.version_info.minor}"',
        },
      },
      {
        id: 'ch2-l2',
        slug: 'venv-and-pip',
        lessonNumber: 2,
        title: 'Virtual Environments (venv) & pip',
        subtitle: 'Keep every project isolated so upgrading one library never breaks another.',
        duration: '7 min',
        level: 'Beginner',
        youWillLearn: [
          'Why installing all packages globally causes version conflicts',
          'How `python -m venv .venv` creates a clean project sandbox',
          'How `pip` and `requirements.txt` make projects reproducible',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Global Clash',
            tag: 'Problem',
            title: 'The Global Dependency Clash',
            body: [
              'Suppose Project A was built last year using `pandas==1.5`, while your new Project B needs `pandas==2.2`. If you install packages globally into your main Python, only ONE version can exist — upgrading breaks Project A!',
              'A **Virtual Environment (`venv`)** solves this by creating a self-contained `.venv` folder inside each project with its own private copy of Python and installed packages.',
            ],
            analogy:
              'Think of `venv` like separate toolboxes for Plumbing and Electrical work. Keeping them in separate boxes guarantees you never accidentally mix up parts between projects.',
            keyPoints: [
              'One `.venv` per project keeps dependencies clean and conflict-free.',
              'Deleting a `.venv` folder is completely safe — you can recreate it in seconds from `requirements.txt`.',
            ],
            visual: {
              mode: 'memory',
              caption: 'Isolated virtual environments prevent version collisions',
              items: [
                { label: 'Project A (.venv)', value: 'pandas 1.5.3', sub: 'Isolated', tone: 'blue' },
                { label: 'Project B (.venv)', value: 'pandas 2.2.0', sub: 'Isolated', tone: 'green' },
              ],
            },
            goodToKnow: 'Never commit your `.venv/` folder to Git — commit `requirements.txt` instead!',
            whatChanged: [{ type: 'add', label: 'Per-project isolated environments' }],
          },
          {
            id: 2,
            shortTitle: 'Workflow',
            tag: 'Commands',
            title: 'The 3-Command venv Workflow',
            body: [
              '1. Create: `python -m venv .venv`',
              '2. Activate: `.venv\\Scripts\\activate` (Windows) or `source .venv/bin/activate` (Mac/Linux).',
              '3. Install & Freeze: `pip install requests` then `pip freeze > requirements.txt`.',
            ],
            visual: {
              mode: 'pipeline',
              caption: 'Standard professional project setup flow',
              items: [
                { label: 'python -m venv .venv', sub: 'Create sandbox', tone: 'blue' },
                { label: 'activate', sub: 'Switch shell PATH', tone: 'amber' },
                { label: 'pip install', sub: 'Install packages', tone: 'purple' },
                { label: 'pip freeze', sub: 'requirements.txt', tone: 'green' },
              ],
            },
            goodToKnow: 'When `.venv` is active, your terminal prompt shows `(.venv)` at the front.',
            whatChanged: [{ type: 'highlight', label: '4-step venv lifecycle' }],
          },
        ],
        presets: [
          {
            id: 'req-parser',
            label: '1. Parse requirements.txt',
            note: 'Simulate parsing a requirements.txt file in Python.',
            code: `reqs = """requests==2.32.3\npandas>=2.2.0\npytest==8.3.0"""\npkgs = [line.split("==")[0].split(">=")[0] for line in reqs.splitlines()]\nprint("Project packages:", pkgs)`,
          },
        ],
        challenge: {
          title: 'Try It: Pin Package Versions',
          prompt: 'Given `packages = [("requests", "2.32.3"), ("pytest", "8.3.0")]`, build `req_lines` as a list of `"name==version"` strings.',
          starterCode: `packages = [("requests", "2.32.3"), ("pytest", "8.3.0")]\n\n# Build list of "name==version" strings\nreq_lines = []\nprint(req_lines)\n`,
          solutionCode: `packages = [("requests", "2.32.3"), ("pytest", "8.3.0")]\nreq_lines = [f"{name}=={ver}" for name, ver in packages]\nprint(req_lines)`,
          testCode: `assert req_lines == ["requests==2.32.3", "pytest==8.3.0"], f"Got {req_lines}"`,
          hint: 'Use a list comprehension: [f"{name}=={ver}" for name, ver in packages]',
        },
      },
    ],
  },
  {
    number: 3,
    title: 'Python Syntax Basics',
    phase: 'Foundations',
    cheatSheet: [
      {
        id: 'ch3-pep8',
        chapter: 3,
        category: 'Style',
        title: 'PEP 8 Naming Conventions',
        snippet: 'user_age = 28          # snake_case variables/functions\nMAX_RETRIES = 3        # UPPER_CASE constants\nclass OrderInvoice:    # PascalCase classes',
        note: 'Consistent naming makes Python code immediately readable to any Python developer.',
      },
    ],
    lessons: [
      {
        id: 'ch3-l1',
        slug: 'indentation-and-variables',
        lessonNumber: 1,
        title: 'Indentation, Variables & Naming Rules',
        subtitle: 'Why whitespace is syntax in Python and how variables work cleanly.',
        duration: '7 min',
        level: 'Beginner',
        youWillLearn: [
          'How 4-space indentation defines code blocks instead of { }',
          'PEP 8 naming rules (snake_case vs UPPER_CASE constants)',
          'Reserved keywords you cannot use as variable names',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Indentation',
            tag: 'Structure',
            title: 'Indentation IS the block structure',
            body: [
              'In other languages (Java, C, JavaScript), curly braces `{ }` tell the computer which lines belong inside an `if` or `for` block. Python replaces braces with **4 spaces of indentation**.',
              'Whenever a line ends with a colon `:`, the very next line MUST be indented by 4 spaces. If lines in the same block don\'t align (e.g., 4 spaces on line 2 and 3 spaces on line 3), Python refuses to run with an `IndentationError`.',
            ],
            analogy:
              'Think of indentation like bullet points and sub-bullets in a Word document: indented items belong *under* the heading above them.',
            keyPoints: [
              'Standard rule: Always use 4 spaces per indentation level.',
              'Dedenting (moving back left) tells Python the block has ended.',
            ],
            commonMistake:
              'Never mix Tabs and Spaces in the same `.py` file — they look identical on screen, but Python treats them differently and raises `TabError`.',
            visual: {
              mode: 'scopes',
              caption: '4-space indentation defines ownership',
              items: [
                { label: 'Level 0 (Top)', value: 'score = 85', sub: 'Always runs', tone: 'blue' },
                { label: 'Level 1 (4 spaces)', value: 'if score >= 80: print("Pass")', sub: 'Runs only when True', tone: 'green' },
              ],
            },
            goodToKnow: 'Configure your editor to insert 4 spaces when you press Tab — never mix tabs and spaces.',
            whatChanged: [{ type: 'add', label: 'Block indentation hierarchy' }],
          },
          {
            id: 2,
            shortTitle: 'Keywords',
            tag: 'Rules',
            title: 'Reserved Keywords & Clean Variable Names',
            body: [
              'Variable names can contain letters, numbers, and underscores `_`, and cannot start with a digit.',
              'You also cannot name a variable after Python keywords like `class`, `for`, `if`, `return`, or `True`.',
            ],
            visual: {
              mode: 'memory',
              caption: 'Valid PEP 8 variable bindings',
              items: [
                { label: 'total_sales', value: '45000', sub: 'snake_case (good)', tone: 'green' },
                { label: 'TAX_RATE', value: '0.18', sub: 'CONSTANT', tone: 'amber' },
              ],
            },
            predictQuiz: {
              question: 'Which of these variable names will cause a SyntaxError in Python?',
              options: ['user_2_name', '_internal_id', '2nd_quarter_sales'],
              correctIndex: 2,
              explanation: 'Python variable names cannot start with a digit (`2nd_quarter_sales` is invalid).',
            },
            goodToKnow: 'Run `import keyword; print(keyword.kwlist)` in the lab to see all reserved keywords.',
            whatChanged: [{ type: 'highlight', label: 'Valid vs invalid identifiers' }],
          },
        ],
        presets: [
          {
            id: 'bmi',
            label: '1. BMI Calculator (#15)',
            note: 'From Cookbook #15: Clean variables and rounding.',
            code: `weight_kg = 70\nheight_m = 1.75\nbmi = round(weight_kg / height_m ** 2, 1)\nprint(f"BMI: {bmi}")`,
          },
          {
            id: 'celsius',
            label: '2. Celsius to F (#6)',
            note: 'From Cookbook #6: Temperature conversion.',
            code: `celsius = 37\nfahrenheit = celsius * 9 / 5 + 32\nprint(f"{celsius}°C = {fahrenheit}°F")`,
          },
        ],
        challenge: {
          title: 'Try It: Celsius to Fahrenheit Function-Free Script',
          prompt: 'Given `celsius = 25`, compute `fahrenheit = celsius * 9 / 5 + 32` and store a formatted string `summary` equal to `"25C is 77.0F"`.',
          starterCode: `celsius = 25\nfahrenheit = 0\nsummary = ""\nprint(summary)\n`,
          solutionCode: `celsius = 25\nfahrenheit = celsius * 9 / 5 + 32\nsummary = f"{celsius}C is {fahrenheit}F"\nprint(summary)`,
          testCode: `assert fahrenheit == 77.0, f"Expected 77.0, got {fahrenheit}"\nassert summary == "25C is 77.0F", f"Got {summary}"`,
          hint: 'Use f"{celsius}C is {fahrenheit}F"',
        },
      },
    ],
  },
  {
    number: 4,
    title: 'Data Types & Memory Model',
    phase: 'Foundations',
    cheatSheet: [
      {
        id: 'ch4-mut',
        chapter: 4,
        category: 'Memory',
        title: 'Immutable vs Mutable Types',
        snippet: '# Immutable: int, float, str, tuple, bool, frozenset\n# Mutable:   list, dict, set\na = [1, 2]; b = a.copy()  # safe independent copy',
        note: 'Assigning `b = a` only copies the reference, NOT the list!',
      },
    ],
    lessons: [
      {
        id: 'ch4-l1',
        slug: 'numbers-strings-bool-none',
        lessonNumber: 1,
        title: 'Core Types: int, float, str, bool & None',
        subtitle: 'Master Python’s building-block types and safe type conversion.',
        duration: '7 min',
        level: 'Beginner',
        youWillLearn: [
          'The 5 everyday types: int, float, str, bool, NoneType',
          'Why `None` represents "no value" (never use "" or 0 for missing data)',
          'Safe explicit casting with int(), float(), str(), bool()',
        ],
        steps: [
          {
            id: 1,
            shortTitle: '5 Core Types',
            tag: 'Data Types',
            title: 'Every value in Python has a strict type',
            body: [
              'Even though you don’t declare types manually, Python tracks exact types on every object: `int` (whole numbers), `float` (decimals), `str` (text), `bool` (`True`/`False`), and `None` (`NoneType`).',
              'Python integers have arbitrary precision — they never overflow like 32-bit ints in C or Java!',
            ],
            visual: {
              mode: 'memory',
              caption: 'Five foundational Python types in memory',
              items: [
                { label: 'count', value: '42', sub: 'int', tone: 'blue' },
                { label: 'price', value: '19.99', sub: 'float', tone: 'amber' },
                { label: 'city', value: '"Pune"', sub: 'str', tone: 'green' },
                { label: 'middle_name', value: 'None', sub: 'NoneType', tone: 'purple' },
              ],
            },
            goodToKnow: 'Check for None using `if x is None:` rather than `if x == None:`.',
            whatChanged: [{ type: 'add', label: 'Core type objects mapped' }],
          },
          {
            id: 2,
            shortTitle: 'Type Casting',
            tag: 'Conversion',
            title: 'Converting between types explicitly',
            body: [
              'Python does NOT silently add `"10" + 5` like JavaScript does (`"105"`). Instead, Python raises a `TypeError` to protect you from hidden data bugs.',
              'Convert explicitly with `int("10") + 5` or `"10" + str(5)`.',
            ],
            predictQuiz: {
              question: 'What does `bool("False")` evaluate to in Python?',
              options: ['False', 'True', 'Raises ValueError'],
              correctIndex: 1,
              explanation: 'Any non-empty string — even `"False"` or `" "` — is truthy, so `bool("False")` is `True`! Only `""` is `False`.',
            },
            visual: {
              mode: 'pipeline',
              caption: 'Explicit conversion prevents silent bugs',
              items: [
                { label: '"42"', sub: 'str', tone: 'amber' },
                { label: 'int("42")', sub: 'cast', tone: 'blue' },
                { label: '42 + 3.5', sub: 'int + float', tone: 'purple' },
                { label: '45.5', sub: 'float', tone: 'green' },
              ],
            },
            goodToKnow: 'Use `int("FF", 16)` or `int("11001", 2)` to parse hex or binary strings!',
            whatChanged: [{ type: 'highlight', label: 'Strict typing + explicit casts' }],
          },
        ],
        presets: [
          {
            id: 'digits',
            label: '1. Sum of Digits (#22)',
            note: 'From Cookbook #22: Convert int -> str -> int digits.',
            code: `n = 98765\ndigit_sum = sum(int(d) for d in str(n))\nprint("Sum of digits:", digit_sum)`,
          },
          {
            id: 'bin-conv',
            label: '2. Binary & Compound (#29, #30)',
            note: 'From Cookbook #29 & #30.',
            code: `print("25 in binary:", bin(25))\nprint("11001 in decimal:", int("11001", 2))`,
          },
        ],
        challenge: {
          title: 'Try It: Armstrong Number Check (#24)',
          prompt: 'An Armstrong number equals the sum of its digits each raised to the power of the number of digits (e.g. 153 = 1³ + 5³ + 3³). Write `is_armstrong(n)` returning `True` or `False`.',
          starterCode: `def is_armstrong(n):\n    # Return True if n is an Armstrong number\n    return False\n\nprint(153, is_armstrong(153))\nprint(123, is_armstrong(123))\n`,
          solutionCode: `def is_armstrong(n):\n    s = str(n)\n    return n == sum(int(d) ** len(s) for d in s)\n\nprint(153, is_armstrong(153))`,
          testCode: `assert is_armstrong(153) is True\nassert is_armstrong(9474) is True\nassert is_armstrong(123) is False`,
          hint: 'Convert n to str(n), get len(s), and sum int(d) ** len(s) for each digit d.',
        },
      },
      {
        id: 'ch4-l2',
        slug: 'mutability-and-memory',
        lessonNumber: 2,
        title: 'Mutability & How Variables Reference Memory',
        subtitle: 'The #1 mental model that separates Python beginners from experts.',
        duration: '8 min',
        level: 'Beginner',
        youWillLearn: [
          'Why Python variables are labels pointing to objects, not boxes',
          'Immutable (int, str, tuple) vs Mutable (list, dict, set)',
          'How `b = a` shares the same list and how `.copy()` prevents bugs',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Labels, Not Boxes',
            tag: 'Memory Model',
            title: 'Variables are sticky-notes attached to objects',
            body: [
              'When you write `a = [1, 2, 3]` and `b = a`, Python does NOT copy the list! Instead, both `a` and `b` become labels pointing to the **exact same list object** in memory.',
              'That means modifying `b` (`b.append(4)`) also changes `a`! This is the #1 surprise for developers coming from Excel, SQL, or C-style languages.',
            ],
            analogy:
              'Imagine sharing a Google Doc link (`b = a`) vs. clicking File → Make a Copy (`b = a.copy()`). Editing a shared Google Doc changes it for everyone; editing a copy leaves the original untouched.',
            keyPoints: [
              'Variables are **references** (pointers/labels), not containers.',
              '`a is b` is `True` when two names point to the same memory object.',
            ],
            visual: {
              mode: 'memory',
              caption: 'a = [1, 2, 3]; b = a — both names share one list',
              items: [
                { label: 'a', value: '[1, 2, 3, 4]', sub: 'id: 0x7f1a (shared)', tone: 'red' },
                { label: 'b', value: '[1, 2, 3, 4]', sub: 'id: 0x7f1a (same!)', tone: 'red' },
              ],
            },
            predictQuiz: {
              question: 'After `x = [10, 20]; y = x; y.append(30)`, what is `len(x)`?',
              options: ['2', '3', 'Raises Error'],
              correctIndex: 1,
              explanation: '`x` and `y` point to the exact same list object, so appending via `y` mutates `x` too (`len(x) == 3`).',
            },
            goodToKnow: 'Use `id(obj)` to inspect the memory identity of any object in Python.',
            whatChanged: [{ type: 'highlight', label: 'Shared reference trap revealed' }],
          },
          {
            id: 2,
            shortTitle: 'Safe Copy',
            tag: 'Solution',
            title: 'Immutable types vs .copy() for Mutable types',
            body: [
              'Immutable objects (`int`, `str`, `tuple`) can never be altered in place — reassigning `s = s + "!"` creates a brand-new string.',
              'For mutable `list`/`dict`/`set`, use `.copy()` (or `copy.deepcopy()` for nested structures) when you want an independent copy.',
            ],
            visual: {
              mode: 'memory',
              caption: 'b = a.copy() creates an independent list object',
              items: [
                { label: 'a', value: '[1, 2, 3]', sub: 'id: 0x7f1a', tone: 'blue' },
                { label: 'b = a.copy()', value: '[1, 2, 3, 4]', sub: 'id: 0x9c40 (new!)', tone: 'green' },
              ],
            },
            goodToKnow: 'Because strings are immutable, `s.upper()` returns a new string — it never modifies `s` in place.',
            whatChanged: [{ type: 'add', label: 'Independent copy via .copy()' }],
          },
        ],
        presets: [
          {
            id: 'ref-demo',
            label: '1. Aliasing vs .copy()',
            note: 'See id(a) == id(b) vs id(a) != id(c).',
            code: `a = [1, 2, 3]\nb = a          # Alias (same object)\nc = a.copy()   # New list\nb.append(99)\nprint("a:", a, "id:", id(a))\nprint("b:", b, "id:", id(b))\nprint("c:", c, "id:", id(c))`,
          },
        ],
        challenge: {
          title: 'Try It: Safe Audit Log Clone',
          prompt: 'Write `append_audit(items, entry)` that returns a NEW list containing all `items` plus `entry`, WITHOUT mutating the original `items` list.',
          starterCode: `def append_audit(items, entry):\n    # Do NOT mutate items!\n    return items\n\norig = ["login", "view"]\nupdated = append_audit(orig, "export")\nprint("orig:", orig, "updated:", updated)\n`,
          solutionCode: `def append_audit(items, entry):\n    cloned = items.copy()\n    cloned.append(entry)\n    return cloned`,
          testCode: `orig = ["a", "b"]\nres = append_audit(orig, "c")\nassert orig == ["a", "b"], "Original list was mutated!"\nassert res == ["a", "b", "c"], f"Got {res}"`,
          hint: 'Start with `cloned = items.copy()` or `return [*items, entry]`.',
        },
      },
    ],
  },
  {
    number: 5,
    title: 'Operators & Precedence',
    phase: 'Foundations',
    cheatSheet: [
      {
        id: 'ch5-ops',
        chapter: 5,
        category: 'Operators',
        title: 'Division & Identity Operators',
        snippet: '7 / 2   # 3.5 (true division)\n7 // 2  # 3   (floor division)\n7 % 2   # 1   (remainder)\nx is None  # identity check (same object)',
        note: 'Use `==` for value equality and `is` for None / object identity.',
      },
    ],
    lessons: [
      {
        id: 'ch5-l1',
        slug: 'operators-and-identity',
        lessonNumber: 1,
        title: 'Arithmetic, Chained Comparisons & `is` vs `==`',
        subtitle: 'Avoid subtle math and identity bugs with Python’s expressive operators.',
        duration: '7 min',
        level: 'Beginner',
        youWillLearn: [
          'True division (/) vs Floor division (//) vs Modulo (%)',
          'Python’s readable chained comparisons: `18 <= age < 65`',
          'The critical difference between `==` (equal value) and `is` (same memory object)',
        ],
        steps: [
          {
            id: 1,
            shortTitle: '/ vs // vs %',
            tag: 'Arithmetic',
            title: 'Division, Floor Division & Modulo',
            body: [
              '`/` always returns a `float`. `//` rounds down to the nearest whole number (floor division). `%` gives the remainder.',
              'Need both at once? `divmod(53, 12)` returns `(4, 5)` in a single step.',
            ],
            visual: {
              mode: 'memory',
              caption: 'Division operators on 53 and 12',
              items: [
                { label: '53 / 12', value: '4.4166...', sub: 'float', tone: 'blue' },
                { label: '53 // 12', value: '4', sub: 'floor quotient', tone: 'green' },
                { label: '53 % 12', value: '5', sub: 'remainder', tone: 'amber' },
                { label: '2 ** 10', value: '1024', sub: 'exponent', tone: 'purple' },
              ],
            },
            goodToKnow: 'Python also supports chained comparisons like `0 <= score <= 100` — no `and` needed!',
            whatChanged: [{ type: 'add', label: 'Division & power operators' }],
          },
          {
            id: 2,
            shortTitle: 'is vs ==',
            tag: 'Identity',
            title: '`==` checks value; `is` checks memory identity',
            body: [
              'Two separate lists `[1, 2]` and `[1, 2]` have equal values (`a == b` is `True`), but they live at different addresses (`a is b` is `False`).',
              'Rule of thumb: always use `==` for comparing values, and reserve `is` for `is None` / `is not None`.',
            ],
            visual: {
              mode: 'comparison',
              leftTitle: 'Value Equality (==)',
              leftCode: 'a = [1, 2]\nb = [1, 2]\na == b  # True',
              leftNote: 'Same contents',
              rightTitle: 'Object Identity (is)',
              rightCode: 'a = [1, 2]\nb = [1, 2]\na is b  # False',
              rightNote: 'Two different objects in memory',
            },
            predictQuiz: {
              question: 'If `a = [1, 2]` and `b = a.copy()`, what is `(a == b, a is b)`?',
              options: ['(True, True)', '(True, False)', '(False, False)'],
              correctIndex: 1,
              explanation: 'They hold equal elements (`==` is True), but `.copy()` created a separate list (`is` is False).',
            },
            goodToKnow: 'Short-circuiting: in `A and B`, if `A` is False, Python never evaluates `B` (great for guarding `x is not None and len(x) > 0`).',
            whatChanged: [{ type: 'highlight', label: '== vs is distinction' }],
          },
        ],
        presets: [
          {
            id: 'leap',
            label: '1. Leap Year (#9)',
            note: 'From Cookbook #9: Logical operators `and` / `or`.',
            code: `for y in (2024, 1900, 2000, 2026):\n    is_leap = y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)\n    print(y, "-> Leap?", is_leap)`,
          },
          {
            id: 'gcd',
            label: '2. GCD & LCM (#26)',
            note: 'From Cookbook #26: math.gcd and math.lcm.',
            code: `import math\nprint("GCD(24, 36):", math.gcd(24, 36))\nprint("LCM(24, 36):", math.lcm(24, 36))`,
          },
        ],
        challenge: {
          title: 'Try It: Leap Year Validator',
          prompt: 'Write `is_leap_year(year)` returning `True` if `year` is divisible by 4 AND (not divisible by 100 OR divisible by 400).',
          starterCode: `def is_leap_year(year):\n    return False\n\nprint(2024, is_leap_year(2024))\nprint(1900, is_leap_year(1900))\n`,
          solutionCode: `def is_leap_year(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`,
          testCode: `assert is_leap_year(2024) is True\nassert is_leap_year(2000) is True\nassert is_leap_year(1900) is False\nassert is_leap_year(2023) is False`,
          hint: 'year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)',
        },
      },
    ],
  },
];
