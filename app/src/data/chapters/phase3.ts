import type { ChapterData } from '../../types/course';

export const PHASE_3_CHAPTERS: ChapterData[] = [
  {
    number: 10,
    title: 'Functions & Clean Interfaces',
    phase: 'Functions & Architecture',
    cheatSheet: [
      {
        id: 'ch10-args',
        chapter: 10,
        category: 'Functions',
        title: 'Parameter Order & *args / **kwargs',
        snippet: 'def connect(host, port=5432, *flags, **opts):\n    """Connect with positional, default, *args, **kwargs."""\n    pass',
        note: 'Order: standard positional/default -> *args -> keyword-only -> **kwargs.',
      },
    ],
    lessons: [
      {
        id: 'ch10-l1',
        slug: 'parameters-args-kwargs',
        lessonNumber: 1,
        title: 'Parameters, Defaults, *args, **kwargs & Traps',
        subtitle: 'Design flexible, self-documenting functions and dodge the mutable-default bug.',
        duration: '8 min',
        level: 'Intermediate',
        youWillLearn: [
          'Positional vs keyword arguments and returning multiple values (tuples)',
          'How `*args` packs extra positionals into a tuple and `**kwargs` packs keywords into a dict',
          'Why `def add(item, bucket=[]):` is a classic Python bug — and the `None` fix',
        ],
        steps: [
          {
            id: 1,
            shortTitle: '*args & **kwargs',
            tag: 'Interfaces',
            title: 'Flexible signatures with `*args` and `**kwargs`',
            body: [
              'Sometimes a function needs to accept any number of inputs — like `sum_all(10, 20, 30)` or `configure(timeout=5, retries=3)`. `*args` collects extra positional arguments into a `tuple`, while `**kwargs` collects extra `key=value` arguments into a `dict`.',
              'The stars (`*` and `**`) are what actually do the magic — `args` and `kwargs` are just standard naming conventions. When calling a function, `*my_list` and `**my_dict` unpack items back out!',
            ],
            analogy:
              'Think of `*args` as a zip-lock bag that gathers loose items into a tuple, and `**kwargs` as a labeled filing folder that gathers `name=value` pairs into a dictionary.',
            keyPoints: [
              'Parameter order rule: `standard_args`, `*args`, `keyword_only`, `**kwargs`.',
              'Inside the function, `args` is a `tuple` and `kwargs` is a `dict`.',
            ],
            visual: {
              mode: 'memory',
              caption: 'Calling report("Sales", 10, 20, region="West", currency="INR")',
              items: [
                { label: 'title', value: '"Sales"', sub: 'positional', tone: 'blue' },
                { label: 'args', value: '(10, 20)', sub: 'tuple', tone: 'amber' },
                { label: 'kwargs', value: '{"region": "West", ...}', sub: 'dict', tone: 'purple' },
              ],
            },
            goodToKnow: 'Always write a short `"""Docstring."""` on line 1 of your function — `fn.__doc__` and IDE tooltips display it automatically.',
            whatChanged: [{ type: 'add', label: '*args & **kwargs packing' }],
          },
          {
            id: 2,
            shortTitle: 'Mutable Default Trap',
            tag: 'Gotcha',
            title: 'Never use `[]` or `{}` as a default parameter!',
            body: [
              'Python evaluates default parameter values ONCE when `def` runs — NOT on every function call.',
              'If you write `def add(x, items=[]):`, every call shares the SAME list! Always use `items=None` and `if items is None: items = []`.',
            ],
            predictQuiz: {
              question: 'Given `def f(x, a=[]): a.append(x); return a`, what does `f(2)` return after `f(1)` was called?',
              options: ['[2]', '[1, 2]', 'Raises TypeError'],
              correctIndex: 1,
              explanation: 'The default list `a=[]` is created once at function definition time, so `f(2)` appends to the same list `[1]`!',
            },
            visual: {
              mode: 'comparison',
              leftTitle: 'Buggy Mutable Default',
              leftCode: 'def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags',
              leftNote: 'Leaks tags across calls!',
              rightTitle: 'Safe None Pattern',
              rightCode: 'def add_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags',
              rightNote: 'Fresh list every call',
            },
            goodToKnow: 'This single rule prevents one of the most notorious Python production bugs.',
            whatChanged: [{ type: 'highlight', label: 'Safe None default pattern' }],
          },
        ],
        presets: [
          {
            id: 'args-kwargs',
            label: '1. *args & **kwargs (#92, #93)',
            note: 'From Cookbook #92 & #93.',
            code: `def total(*nums):\n    return sum(nums)\n\ndef profile(**info):\n    return ", ".join(f"{k}={v}" for k, v in info.items())\n\nprint("Total:", total(5, 10, 15, 20))\nprint("Profile:", profile(name="Ravi", role="Analyst"))`,
          },
          {
            id: 'multi-return',
            label: '2. Multiple Return Values (#91)',
            note: 'From Cookbook #91: Return min, max, avg as a tuple.',
            code: `def stats(nums):\n    return min(nums), max(nums), sum(nums) / len(nums)\n\nlo, hi, avg = stats([4, 8, 6, 10])\nprint(f"min={lo}, max={hi}, avg={avg}")`,
          },
        ],
        challenge: {
          title: 'Try It: Flexible Invoice Summary',
          prompt: 'Write `invoice_total(*amounts, tax_rate=0.18)` that sums all `*amounts`, applies `tax_rate`, and returns the result rounded to 2 decimals.',
          starterCode: `def invoice_total(*amounts, tax_rate=0.18):\n    return 0.0\n\nprint(invoice_total(100, 200, 300))\nprint(invoice_total(100, 200, tax_rate=0.05))\n`,
          solutionCode: `def invoice_total(*amounts, tax_rate=0.18):\n    return round(sum(amounts) * (1 + tax_rate), 2)`,
          testCode: `assert invoice_total(100, 200, 300) == 708.0\nassert invoice_total(100, 200, tax_rate=0.05) == 315.0`,
          hint: 'Use sum(amounts) * (1 + tax_rate) wrapped in round(..., 2).',
        },
      },
    ],
  },
  {
    number: 11,
    title: 'Advanced Functions & Recursion',
    phase: 'Functions & Architecture',
    cheatSheet: [
      {
        id: 'ch11-fn',
        chapter: 11,
        category: 'Functional',
        title: 'First-Class Functions, Lambda & Closures',
        snippet: 'sorted(words, key=lambda w: len(w))\ndef make_mult(k):\n    return lambda x: x * k  # closure remembers k',
        note: 'Functions can be stored in variables, passed as arguments, and returned.',
      },
    ],
    lessons: [
      {
        id: 'ch11-l1',
        slug: 'first-class-lambda-closures-recursion',
        lessonNumber: 1,
        title: 'First-Class Functions, Lambdas, Closures & Recursion',
        subtitle: 'Pass behavior as data, build closures, and trace recursive call stacks.',
        duration: '9 min',
        level: 'Intermediate',
        youWillLearn: [
          'Functions as first-class objects (`sorted(..., key=len)`, `map`, `filter`)',
          'How closures capture variables from an enclosing function',
          'Base case + recursive step in recursion & classic algorithms',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'First-Class & Lambda',
            tag: 'Functional',
            title: 'Functions are objects you can pass around',
            body: [
              'In Python, functions are **first-class objects** — meaning a function like `len` or `str.upper` can be stored in a variable, put in a list, or passed as an argument into another function like `sorted(words, key=len)`.',
              '`lambda x: x * x` creates a tiny one-line anonymous function on the spot — ideal for short sorting keys without writing a full `def` block.',
            ],
            analogy:
              'Passing `key=len` to `sorted()` is like handing a judge a custom scoring rulebook ("Don\'t sort alphabetically — sort by word length!").',
            commonMistake:
              'When passing a function as an argument, pass `key=len` WITHOUT parentheses! Writing `key=len()` tries to call `len()` immediately and crashes.',
            visual: {
              mode: 'pipeline',
              caption: 'Passing key=len into sorted()',
              items: [
                { label: '["banana", "kiwi", "apple"]', sub: 'input', tone: 'blue' },
                { label: 'key=len -> (6, 4, 5)', sub: 'measure', tone: 'amber' },
                { label: '["kiwi", "apple", "banana"]', sub: 'sorted', tone: 'green' },
              ],
            },
            goodToKnow: 'In modern Python, list comprehensions are usually preferred over `map()` + `filter()` with `lambda`.',
            whatChanged: [{ type: 'add', label: 'Higher-order key= function' }],
          },
          {
            id: 2,
            shortTitle: 'Closures & Recursion',
            tag: 'Call Stack',
            title: 'Closures & Recursive Call Stacks',
            body: [
              'A **closure** is a nested function that remembers variables from its outer function even after the outer function has returned.',
              'A **recursive** function calls itself on a smaller subproblem until it hits a **base case** (`if n < 2: return 1`). Without a base case, Python stops at `RecursionError`.',
            ],
            predictQuiz: {
              question: 'In `def fact(n): return 1 if n < 2 else n * fact(n - 1)`, how many frames are on the stack for `fact(4)`?',
              options: ['1 frame', '4 frames (4 -> 3 -> 2 -> 1)', 'Infinite frames'],
              correctIndex: 1,
              explanation: 'Each call waits on the call stack until `fact(1)` returns `1`, then multiplies back up: `2*1 -> 3*2 -> 4*6 = 24`.',
            },
            visual: {
              mode: 'scopes',
              caption: 'Recursion Call Stack unwinding for fact(4)',
              items: [
                { label: 'fact(4)', value: '4 * fact(3) -> 24', tone: 'blue' },
                { label: 'fact(3)', value: '3 * fact(2) -> 6', tone: 'amber' },
                { label: 'fact(2)', value: '2 * fact(1) -> 2', tone: 'purple' },
                { label: 'fact(1) [Base Case]', value: 'returns 1', tone: 'green' },
              ],
            },
            goodToKnow: 'Add `@functools.lru_cache(None)` to memoize expensive recursion like Fibonacci!',
            whatChanged: [{ type: 'highlight', label: 'Call stack & base case' }],
          },
        ],
        presets: [
          {
            id: 'bsearch-twosum',
            label: '1. Two-Sum & Binary Search (#107, #113)',
            note: 'From Cookbook #107 & #113.',
            code: `def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return seen[target - n], i\n        seen[n] = i\n\nprint("Two-Sum:", two_sum([2, 7, 11, 15], 9))`,
          },
          {
            id: 'closure-demo',
            label: '2. Closure Multiplier',
            note: 'Inner function remembers `factor` even after `make_multiplier` exits.',
            code: `def make_multiplier(factor):\n    def multiply(x):\n        return x * factor\n    return multiply\n\ntriple = make_multiplier(3)\nprint("triple(14) =", triple(14))`,
          },
        ],
        challenge: {
          title: 'Try It: Balanced Brackets Validator (#115)',
          prompt: 'Write `is_balanced(s)` using a stack list to return `True` if brackets `()`, `[]`, `{}` are properly balanced and `False` otherwise.',
          starterCode: `def is_balanced(s):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    return False\n\nprint(is_balanced("{[()]}"), is_balanced("(]"))\n`,
          solutionCode: `def is_balanced(s):\n    stack = []\n    pairs = {")": "(", "]": "[", "}": "{"}\n    for ch in s:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack`,
          testCode: `assert is_balanced("{[()]}") is True\nassert is_balanced("(]") is False\nassert is_balanced("((()))") is True\nassert is_balanced("([)]") is False`,
          hint: 'Push opening brackets onto stack; on closing bracket check `stack and stack.pop() == pairs[ch]`.',
        },
      },
    ],
  },
  {
    number: 12,
    title: 'Scope, Namespaces & LEGB',
    phase: 'Functions & Architecture',
    cheatSheet: [
      {
        id: 'ch12-legb',
        chapter: 12,
        category: 'Scope',
        title: 'LEGB Lookup Order',
        snippet: '# L = Local -> E = Enclosing -> G = Global -> B = Built-in\n# Prefer returning new values over `global` keyword!',
        note: 'Assigning a variable inside a function makes it Local unless declared `global` or `nonlocal`.',
      },
    ],
    lessons: [
      {
        id: 'ch12-l1',
        slug: 'legb-rule-and-namespaces',
        lessonNumber: 1,
        title: 'The LEGB Rule, Shadowing & UnboundLocalError',
        subtitle: 'Understand exactly where Python looks when you reference any variable name.',
        duration: '7 min',
        level: 'Intermediate',
        youWillLearn: [
          'The 4 scopes in order: Local → Enclosing → Global → Built-in (LEGB)',
          'Why assigning `x = x + 1` inside a function causes `UnboundLocalError`',
          'When to use `nonlocal` vs returning values cleanly',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'LEGB Lookup',
            tag: 'Namespaces',
            title: 'How Python resolves a variable name (L → E → G → B)',
            body: [
              'Whenever Python sees a variable name like `len` or `tax`, it searches four concentric scopes from inside out: **L**ocal (inside current `def`) → **E**nclosing (outer `def` for closures) → **G**lobal (top-level `.py` file) → **B**uilt-in (`print`, `len`, `int`).',
              'Python stops at the FIRST scope where it finds the name. That means if you accidentally name a local variable `list = [1, 2]`, you **shadow** (hide) Python\'s built-in `list()` function!',
            ],
            analogy:
              'LEGB is like looking for your keys: check your own pocket first (**L**ocal), then your backpack (**E**nclosing), then your desk (**G**lobal), then the building\'s lost-and-found (**B**uilt-in).',
            keyPoints: [
              'Local variables live only while the function runs and vanish when it returns.',
              'Inner functions can read outer variables, but need `nonlocal` or `global` to reassign them.',
            ],
            visual: {
              mode: 'scopes',
              caption: 'Concentric LEGB Scope Lookup',
              items: [
                { label: 'L · Local', value: 'Inside current def', sub: 'Checked 1st', tone: 'green' },
                { label: 'E · Enclosing', value: 'Outer def (closures)', sub: 'Checked 2nd', tone: 'blue' },
                { label: 'G · Global', value: 'Top-level .py module', sub: 'Checked 3rd', tone: 'amber' },
                { label: 'B · Built-in', value: 'print, len, sum, int', sub: 'Checked last', tone: 'purple' },
              ],
            },
            goodToKnow: 'Never name variables `list`, `dict`, `str`, `id`, or `sum` — you will shadow Python’s built-ins!',
            whatChanged: [{ type: 'add', label: '4-layer LEGB lookup' }],
          },
          {
            id: 2,
            shortTitle: 'UnboundLocalError',
            tag: 'Gotcha',
            title: 'Avoiding UnboundLocalError & `global`',
            body: [
              'If a function assigns to `count` anywhere inside its body (`count += 1`), Python marks `count` as **Local** for the entire function.',
              'Reading `count` before that assignment raises `UnboundLocalError`. Prefer passing arguments and returning updated values instead of mutating `global` state.',
            ],
            predictQuiz: {
              question: 'If `x = 10` globally, and `def f(): print(x); x = 20`, what happens when you call `f()`?',
              options: ['Prints 10', 'Prints 20', 'Raises UnboundLocalError'],
              correctIndex: 2,
              explanation: 'Because `x = 20` appears inside `f`, Python treats `x` as local everywhere in `f`, so `print(x)` reads an unassigned local variable!',
            },
            visual: {
              mode: 'comparison',
              leftTitle: 'Fragile Global Mutation',
              leftCode: 'count = 0\ndef bump():\n    global count\n    count += 1',
              leftNote: 'Harder to test & debug',
              rightTitle: 'Clean Pure Function',
              rightCode: 'def bump(count):\n    return count + 1\n\ncount = bump(0)',
              rightNote: 'Predictable & testable',
            },
            goodToKnow: 'Use `nonlocal` inside a nested closure when you truly need to update an enclosing counter.',
            whatChanged: [{ type: 'highlight', label: 'UnboundLocalError explained' }],
          },
        ],
        presets: [
          {
            id: 'legb-demo',
            label: '1. LEGB & nonlocal',
            note: 'Watch Local, Enclosing (nonlocal), and Global scopes work together.',
            code: `x = "global"\n\ndef outer():\n    count = 0\n    def inner():\n        nonlocal count\n        count += 1\n        return count\n    return inner\n\ncounter = outer()\nprint(counter(), counter(), "outer x:", x)`,
          },
        ],
        challenge: {
          title: 'Try It: Stateful Counter via Closure (nonlocal)',
          prompt: 'Write `make_counter(start=0)` returning a function `inc()` that increments and returns the count on each call using `nonlocal`.',
          starterCode: `def make_counter(start=0):\n    count = start\n    def inc():\n        # Use nonlocal count\n        return count\n    return inc\n\nc = make_counter(10)\nprint(c(), c())\n`,
          solutionCode: `def make_counter(start=0):\n    count = start\n    def inc():\n        nonlocal count\n        count += 1\n        return count\n    return inc`,
          testCode: `c = make_counter(10)\nassert c() == 11 and c() == 12 and c() == 13`,
          hint: 'Add `nonlocal count` then `count += 1` inside `inc()`.',
        },
      },
    ],
  },
  {
    number: 13,
    title: 'Modules, Packages & Project Structure',
    phase: 'Functions & Architecture',
    cheatSheet: [
      {
        id: 'ch13-main',
        chapter: 13,
        category: 'Modules',
        title: 'The __main__ Guard',
        snippet: 'if __name__ == "__main__":\n    main()  # Only runs when executed directly, NOT when imported',
        note: 'Always wrap script execution in `if __name__ == "__main__":`.',
      },
    ],
    lessons: [
      {
        id: 'ch13-l1',
        slug: 'imports-packages-and-main',
        lessonNumber: 1,
        title: 'Imports, sys.path, Packages & `__name__ == "__main__"`',
        subtitle: 'Organize growing codebases into clean modules without circular import deadlocks.',
        duration: '7 min',
        level: 'Intermediate',
        youWillLearn: [
          'Different import styles (`import math`, `from math import sqrt`, `import pandas as pd`)',
          'Why `if __name__ == "__main__":` protects reusable modules',
          'How packages (`__init__.py`) and `sys.path` resolve imports, and avoiding circular imports',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'sys.path & __main__',
            tag: 'Modules',
            title: 'How Python finds modules & why `__main__` matters',
            body: [
              'Every `.py` file is a **module**. When you write `import utils`, Python searches `sys.path` in order: your current project folder → `PYTHONPATH` → installed `.venv` packages (`site-packages`).',
              'When you run `python utils.py` directly, Python sets `__name__ = "__main__"`. When another file imports `utils`, Python sets `__name__ = "utils"`. Wrapping script code in `if __name__ == "__main__":` prevents test code from running on import!',
            ],
            analogy:
              '`if __name__ == "__main__":` is like a front door sign on a workshop: "Run the assembly line ONLY if someone walked directly into this building — not if they just borrowed a tool from the shelf."',
            commonMistake:
              'If you put `print("Testing...")` at the top level of `utils.py` without the `__main__` guard, every script that imports `utils` will print `"Testing..."`!',
            visual: {
              mode: 'pipeline',
              caption: 'Import resolution order in sys.path',
              items: [
                { label: '1. Current Folder', sub: 'Checked first', tone: 'blue' },
                { label: '2. Standard Library', sub: 'math, json, os', tone: 'amber' },
                { label: '3. site-packages', sub: '.venv / pip', tone: 'green' },
              ],
            },
            predictQuiz: {
              question: 'When `utils.py` is imported by `main.py`, what is `__name__` inside `utils.py`?',
              options: ['"__main__"', '"utils"', 'None'],
              correctIndex: 1,
              explanation: 'Only the directly executed entry file has `__name__ == "__main__"`; imported modules get their module name (`"utils"`).',
            },
            goodToKnow: 'Use `dir(module)` to explore all functions and constants exposed by any module.',
            whatChanged: [{ type: 'add', label: 'sys.path & __main__ guard' }],
          },
          {
            id: 2,
            shortTitle: 'Circular Imports',
            tag: 'Architecture',
            title: 'Packages & Avoiding Circular Imports',
            body: [
              'A folder with `__init__.py` is a **package**, allowing clean imports like `from app.services import billing`.',
              'If `a.py` imports `b.py` and `b.py` imports `a.py` at the top level, you hit a **Circular Import** `ImportError`. Fix it by extracting shared code into a third `models.py` module.',
            ],
            visual: {
              mode: 'comparison',
              leftTitle: 'Circular Deadlock',
              leftCode: 'a.py -> imports b.py\nb.py -> imports a.py',
              leftNote: 'Raises ImportError / AttributeError',
              rightTitle: 'Clean Layered Dependency',
              rightCode: 'a.py -> imports shared.py\nb.py -> imports shared.py',
              rightNote: 'One-way acyclic graph',
            },
            goodToKnow: 'Prefer explicit absolute imports (`from pkg.mod import fn`) over `from mod import *`.',
            whatChanged: [{ type: 'highlight', label: 'Acyclic package design' }],
          },
        ],
        presets: [
          {
            id: 'stdlib-tour',
            label: '1. Explore Stdlib & __name__',
            note: 'Inspect __name__ and standard library modules.',
            code: `import math, datetime\nprint("Current __name__:", __name__)\nprint("Days in 2026:", (datetime.date(2026, 12, 31) - datetime.date(2026, 1, 1)).days)\nprint("sqrt(144):", math.sqrt(144))`,
          },
        ],
        challenge: {
          title: 'Try It: Safe Module Helper',
          prompt: 'Import `statistics` and write `summarize_scores(scores)` returning a dict `{"mean": ..., "median": ...}` using `statistics.mean` and `statistics.median`.',
          starterCode: `import statistics\n\ndef summarize_scores(scores):\n    return {}\n\nprint(summarize_scores([70, 80, 90, 100]))\n`,
          solutionCode: `import statistics\n\ndef summarize_scores(scores):\n    return {"mean": statistics.mean(scores), "median": statistics.median(scores)}`,
          testCode: `res = summarize_scores([70, 80, 90, 100])\nassert res == {"mean": 85, "median": 85.0}, f"Got {res}"`,
          hint: 'Call statistics.mean(scores) and statistics.median(scores).',
        },
      },
    ],
  },
];
