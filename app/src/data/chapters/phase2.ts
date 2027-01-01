import type { ChapterData } from '../../types/course';

export const PHASE_2_CHAPTERS: ChapterData[] = [
  {
    number: 6,
    title: 'String Operations & Formatting',
    phase: 'Data & Flow',
    cheatSheet: [
      {
        id: 'ch6-slice',
        chapter: 6,
        category: 'Strings',
        title: 'Slicing & Reversing',
        snippet: 's = "PYTHON"\ns[0:3]    # "PYT"\ns[-2:]    # "ON"\ns[::-1]   # "NOHTYP" (reverse)',
        note: 'Slice syntax is [start:stop:step] where stop is exclusive.',
      },
      {
        id: 'ch6-fstr',
        chapter: 6,
        category: 'Strings',
        title: 'Modern f-string Formatting',
        snippet: 'f"{val:,.2f}"   # 1,250.50\nf"{pct:.1%}"    # 85.4%',
        note: 'f-strings are faster and more readable than .format() or %.',
      },
    ],
    lessons: [
      {
        id: 'ch6-l1',
        slug: 'indexing-slicing-methods',
        lessonNumber: 1,
        title: 'String Indexing, Slicing & Cleaning Methods',
        subtitle: 'Slice, reverse, strip, split, and normalize messy real-world text.',
        duration: '8 min',
        level: 'Beginner',
        youWillLearn: [
          'Positive (0, 1, 2...) and negative (-1, -2...) character indexing',
          'Slice notation `[start:stop:step]` and `[::-1]` to reverse',
          'Essential cleaning methods: `.strip()`, `.lower()`, `.replace()`, `.split()`, `.join()`',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Index Ruler',
            tag: 'Indexing',
            title: 'Positive & Negative Indexing',
            body: [
              'Every character in a string has two positions: a positive index starting at `0` from the left (`0, 1, 2...`), and a negative index starting at `-1` from the right (`-1` is always the last character).',
              'To extract a slice, use `s[start:stop:step]`. Crucially, `start` is **included**, while `stop` is **excluded** (Python stops right before `stop`).',
            ],
            analogy:
              'Think of slice indices like fence posts between letters: `0` is before the 1st letter, `2` is before `"T"`, and `5` is after `"O"` — so `s[2:5]` grabs the 3 letters between post 2 and post 5 (`"THO"`).',
            keyPoints: [
              '`s[0]` = first character; `s[-1]` = last character.',
              '`s[:3]` = first 3 characters; `s[-3:]` = last 3 characters.',
              '`s[::-1]` = reverse the entire string cleanly.',
            ],
            visual: {
              mode: 'sequence',
              caption: 'Index map for s = "PYTHON"',
              items: [
                { label: 'P', sub: '0 / -6', tone: 'blue' },
                { label: 'Y', sub: '1 / -5', tone: 'blue' },
                { label: 'T', sub: '2 / -4', tone: 'amber', active: true },
                { label: 'H', sub: '3 / -3', tone: 'amber', active: true },
                { label: 'O', sub: '4 / -2', tone: 'amber', active: true },
                { label: 'N', sub: '5 / -1', tone: 'green' },
              ],
            },
            goodToKnow: 'Remember: `s[2:5]` includes index 2, 3, 4 and STOPS before 5 → `"THO"`.',
            whatChanged: [{ type: 'add', label: 'Dual-index ruler [2:5] = "THO"' }],
          },
          {
            id: 2,
            shortTitle: 'Methods & f-strings',
            tag: 'Transform',
            title: 'Clean, Split, Join & f-strings',
            body: [
              'Strings are immutable, so methods like `.strip()` and `.title()` return a fresh cleaned string.',
              'Use `.split()` to turn a sentence into a list of words, and `" ".join(words)` to glue them back together.',
            ],
            visual: {
              mode: 'pipeline',
              caption: 'Real-world text normalization pipeline',
              items: [
                { label: '"  asha_r@DATA.in  "', sub: 'raw', tone: 'amber' },
                { label: '.strip().lower()', sub: 'clean', tone: 'blue' },
                { label: '"asha_r@data.in"', sub: 'normalized', tone: 'green' },
              ],
            },
            predictQuiz: {
              question: 'What is `"-".join(["2026", "12", "30"])`?',
              options: ['"2026 12 30"', '"2026-12-30"', '["2026-12-30"]'],
              correctIndex: 1,
              explanation: 'The separator string `"-"` goes between every item in the list.',
            },
            goodToKnow: 'Raw strings `r"C:\\new\\data"` ignore backslashes — essential for Windows paths and Regex!',
            whatChanged: [{ type: 'highlight', label: 'split/join & raw strings' }],
          },
        ],
        presets: [
          {
            id: 'anagram',
            label: '1. Anagram & Palindrome (#32, #38)',
            note: 'From Cookbook #32 & #38.',
            code: `s = "Madam"\nprint("Palindrome:", s.lower() == s.lower()[::-1])\nprint("Anagram:", sorted("listen") == sorted("silent"))`,
          },
          {
            id: 'digits-only',
            label: '2. Extract Digits (#42)',
            note: 'From Cookbook #42: Keep only digits from messy text.',
            code: `raw = "Order #A12-B34"\ndigits = "".join(c for c in raw if c.isdigit())\nprint("Digits:", digits)`,
          },
        ],
        challenge: {
          title: 'Try It: Clean & Format Customer Name',
          prompt: 'Write `clean_name(raw)` that strips leading/trailing spaces, collapses multiple internal spaces to a single space, and returns Title Case (e.g. `"  asha   RAO  "` → `"Asha Rao"`).',
          starterCode: `def clean_name(raw):\n    return raw\n\nprint(repr(clean_name("  asha   RAO  ")))\n`,
          solutionCode: `def clean_name(raw):\n    return " ".join(raw.split()).title()`,
          testCode: `assert clean_name("  asha   RAO  ") == "Asha Rao"\nassert clean_name("ravi kumar") == "Ravi Kumar"`,
          hint: 'Calling raw.split() with no arguments splits on any whitespace and strips edges automatically!',
        },
      },
    ],
  },
  {
    number: 7,
    title: 'Control Flow & Pattern Matching',
    phase: 'Data & Flow',
    cheatSheet: [
      {
        id: 'ch7-truthy',
        chapter: 7,
        category: 'Control Flow',
        title: 'Falsy Values in Python',
        snippet: '# Falsy: False, None, 0, 0.0, "", [], {}, set()\n# Everything else is Truthy!\nif items:  # True when items is non-empty',
        note: 'Write `if items:` instead of `if len(items) > 0:`.',
      },
      {
        id: 'ch7-match',
        chapter: 7,
        category: 'Control Flow',
        title: 'match-case (Python 3.10+)',
        snippet: 'match code:\n    case 200: return "OK"\n    case 404: return "Not Found"\n    case _:   return "Other"',
        note: 'Clean structural pattern matching with `_` as the wildcard default.',
      },
    ],
    lessons: [
      {
        id: 'ch7-l1',
        slug: 'if-truthy-match-case',
        lessonNumber: 1,
        title: 'if/elif/else, Truthy/Falsy & match-case',
        subtitle: 'Write flat, readable branching logic without deeply nested pyramids.',
        duration: '7 min',
        level: 'Beginner',
        youWillLearn: [
          'if / elif / else and one-line ternary expressions',
          'Python’s Truthy and Falsy rules (`[]`, `""`, `0`, `None`)',
          'Modern `match-case` pattern matching (Python 3.10+)',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Truthy/Falsy',
            tag: 'Evaluation',
            title: 'Truthy & Falsy: What counts as True in an `if`?',
            body: [
              'In Python, you don\'t have to write `if len(cart) > 0:` or `if count != 0:`. Every value has an automatic truthiness: empty containers (`[]`, `{}`, `""`), `0`, `0.0`, and `None` are **Falsy**; everything else is **Truthy**.',
              'This lets you write clean, English-like checks such as `if cart:` ("if the cart has items") or `if not username:` ("if username is empty").',
            ],
            analogy:
              'Think of Truthy/Falsy like a quick yes/no check on a box: an empty box (`[]`, `""`, `0`) means "nothing here" (`False`), while a box with anything inside (`[0]`, `"hi"`) means "something is here" (`True`).',
            commonMistake:
              'Be careful when `0` is a valid number (like `balance = 0` or `score = 0`)! `if balance:` treats `0` as Falsy — so for numbers where `0` is valid, write `if balance is not None:` instead.',
            visual: {
              mode: 'memory',
              caption: 'Falsy vs Truthy scanner',
              items: [
                { label: '0 / 0.0 / None', value: 'Falsy', sub: 'Skipped by if', tone: 'red' },
                { label: '"" / [] / {}', value: 'Falsy', sub: 'Empty = False', tone: 'red' },
                { label: '"hi" / [0] / -1', value: 'Truthy', sub: 'Non-empty = True', tone: 'green' },
              ],
            },
            predictQuiz: {
              question: 'Is `[0]` Truthy or Falsy in Python?',
              options: ['Falsy (because it contains 0)', 'Truthy (because the list is non-empty)', 'Raises TypeError'],
              correctIndex: 1,
              explanation: '`[0]` has length 1, so the list itself is non-empty and therefore Truthy!',
            },
            goodToKnow: 'Ternary syntax: `label = "Even" if n % 2 == 0 else "Odd"`.',
            whatChanged: [{ type: 'add', label: 'Truthy/Falsy ruleset' }],
          },
          {
            id: 2,
            shortTitle: 'match-case',
            tag: 'Python 3.10+',
            title: 'Structural Pattern Matching with `match-case`',
            body: [
              'When routing commands, HTTP status codes, or event types, `match-case` is cleaner than a long chain of `elif`s.',
              'Use `case _:` at the bottom as the catch-all default.',
            ],
            visual: {
              mode: 'pipeline',
              caption: 'match code routes directly to the matching case',
              items: [
                { label: 'code = 404', sub: 'input', tone: 'blue' },
                { label: 'case 200', sub: 'skip', tone: 'default', active: false },
                { label: 'case 404', sub: 'MATCH!', tone: 'green' },
                { label: '"Not Found"', sub: 'returned', tone: 'green' },
              ],
            },
            goodToKnow: 'You can combine patterns with `|` — e.g. `case 400 | 404: return "Client Error"`.',
            whatChanged: [{ type: 'highlight', label: 'match-case routing' }],
          },
        ],
        presets: [
          {
            id: 'http-match',
            label: '1. HTTP match-case (#149)',
            note: 'From Cookbook #149.',
            code: `def http_status(code):\n    match code:\n        case 200: return "OK"\n        case 404: return "Not Found"\n        case 500 | 502: return "Server Error"\n        case _: return "Other"\n\nfor c in (200, 404, 502, 418):\n    print(c, "->", http_status(c))`,
          },
        ],
        challenge: {
          title: 'Try It: Tiered Discount Classifier',
          prompt: 'Write `discount_rate(amount)` returning `0.20` if `amount >= 10000`, `0.10` if `amount >= 5000`, `0.05` if `amount >= 1000`, else `0.0`.',
          starterCode: `def discount_rate(amount):\n    return 0.0\n\nprint(12000, discount_rate(12000))\n`,
          solutionCode: `def discount_rate(amount):\n    if amount >= 10000: return 0.20\n    if amount >= 5000: return 0.10\n    if amount >= 1000: return 0.05\n    return 0.0`,
          testCode: `assert discount_rate(10000) == 0.20\nassert discount_rate(6500) == 0.10\nassert discount_rate(1000) == 0.05\nassert discount_rate(500) == 0.0`,
          hint: 'Check the largest threshold (10000) first with if/elif/else.',
        },
      },
    ],
  },
  {
    number: 8,
    title: 'Loops, Iteration & Iterators',
    phase: 'Data & Flow',
    cheatSheet: [
      {
        id: 'ch8-iter',
        chapter: 8,
        category: 'Loops',
        title: 'Pythonic Iteration Helpers',
        snippet: 'for idx, val in enumerate(items, start=1): ...\nfor name, score in zip(names, scores): ...',
        note: 'Never write `for i in range(len(items)):` when `enumerate()` or `zip()` works.',
      },
    ],
    lessons: [
      {
        id: 'ch8-l1',
        slug: 'for-while-enumerate-zip',
        lessonNumber: 1,
        title: 'for, while, enumerate(), zip() & Loop-else',
        subtitle: 'Iterate cleanly over sequences without off-by-one index bugs.',
        duration: '8 min',
        level: 'Beginner',
        youWillLearn: [
          'Why `for item in items:` beats manual `i = 0` counters',
          'Pairing indices with `enumerate()` and parallel lists with `zip()`',
          'How `break`, `continue`, and `for-else` work together',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'enumerate & zip',
            tag: 'Pythonic',
            title: 'Stop writing `range(len(items))` — use `enumerate` & `zip`',
            body: [
              'In C or Java, you often loop using an integer counter (`for i = 0; i < len(items); i++`). In Python, `for item in items:` gives you each item directly — no index counter needed!',
              'When you DO need the position number, wrap the list with `enumerate(items, start=1)`. When you need to walk two lists together, pair them with `zip(names, scores)`.',
            ],
            analogy:
              '`zip()` works just like a physical jacket zipper: it takes the 1st tooth from the left list and pairs it with the 1st tooth from the right list, one step at a time.',
            commonMistake:
              'Never add or remove items from a list *while* looping over that same list (`for x in items: items.remove(x)`) — Python will skip elements! Loop over `items.copy()` or build a new list with a comprehension instead.',
            visual: {
              mode: 'sequence',
              caption: 'zip(["Asha", "Ravi"], [91, 78]) pairs items cleanly',
              items: [
                { label: '("Asha", 91)', sub: 'pair 0', tone: 'blue', active: true },
                { label: '("Ravi", 78)', sub: 'pair 1', tone: 'green', active: true },
              ],
            },
            goodToKnow: '`zip(*matrix)` is a famous 1-line idiom to transpose rows and columns!',
            whatChanged: [{ type: 'add', label: 'enumerate & zip pairing' }],
          },
          {
            id: 2,
            shortTitle: 'for-else & Iterators',
            tag: 'Protocol',
            title: 'break, continue, `for-else` & Iterator Protocol',
            body: [
              'A `for ... else:` block runs the `else` part ONLY if the loop finished normally without hitting `break` — ideal for search or prime checks.',
              'Under the hood, `for` calls `iter(obj)` and repeatedly calls `next()` until `StopIteration` is raised.',
            ],
            predictQuiz: {
              question: 'In a `for x in [1, 2, 3]: ... else: print("Done")`, when does `"Done"` print?',
              options: [
                'Only if `break` was executed',
                'Only if the loop completed WITHOUT hitting `break`',
                'Never',
              ],
              correctIndex: 1,
              explanation: '`else` on a loop means "no break occurred" (often thought of as `nobreak`).',
            },
            visual: {
              mode: 'pipeline',
              caption: 'How Python’s for-loop runs under the hood',
              items: [
                { label: 'iter(seq)', sub: 'get iterator', tone: 'blue' },
                { label: 'next(it)', sub: 'yield item', tone: 'amber' },
                { label: 'StopIteration', sub: 'exit loop cleanly', tone: 'green' },
              ],
            },
            goodToKnow: 'Use `itertools.accumulate()` for running totals in one line.',
            whatChanged: [{ type: 'highlight', label: 'for-else & StopIteration' }],
          },
        ],
        presets: [
          {
            id: 'fizzbuzz',
            label: '1. FizzBuzz & Enumerate (#80, #84)',
            note: 'From Cookbook #80 & #84.',
            code: `for i, lang in enumerate(["SQL", "Python", "Docker"], start=1):\n    print(f"{i}. {lang}")\n\nfb = ["FizzBuzz" if i%15==0 else "Fizz" if i%3==0 else "Buzz" if i%5==0 else str(i) for i in range(1, 16)]\nprint(" ".join(fb))`,
          },
          {
            id: 'transpose',
            label: '2. Matrix Transpose (#153)',
            note: 'From Cookbook #153: Transpose a 2x3 matrix with zip(*m).',
            code: `matrix = [[1, 2, 3], [4, 5, 6]]\ntransposed = [list(col) for col in zip(*matrix)]\nprint("Transposed:", transposed)`,
          },
        ],
        challenge: {
          title: 'Try It: Prime Checker with for-else (#19, #88)',
          prompt: 'Write `is_prime(n)` returning `True` for prime integers >= 2 and `False` otherwise.',
          starterCode: `def is_prime(n):\n    if n < 2:\n        return False\n    return True\n\nprint([x for x in range(1, 20) if is_prime(x)])\n`,
          solutionCode: `def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, int(n ** 0.5) + 1):\n        if n % d == 0:\n            return False\n    return True`,
          testCode: `assert [x for x in range(1, 15) if is_prime(x)] == [2, 3, 5, 7, 11, 13]\nassert is_prime(1) is False\nassert is_prime(97) is True`,
          hint: 'Loop d from 2 to int(n ** 0.5) + 1; if n % d == 0 return False.',
        },
      },
    ],
  },
  {
    number: 9,
    title: 'Core Data Structures & Collections',
    phase: 'Data & Flow',
    cheatSheet: [
      {
        id: 'ch9-ds',
        chapter: 9,
        category: 'Data Structures',
        title: 'List vs Tuple vs Set vs Dict',
        snippet: 'nums = [1, 2, 3]          # ordered, mutable\npt   = (10, 20)           # ordered, immutable\nseen = {1, 2, 3}          # unique, O(1) lookup\nuser = {"name": "Asha"}   # key->val, O(1) lookup',
        note: 'Use `set` or `dict` for fast membership checks (`x in seen`).',
      },
      {
        id: 'ch9-coll',
        chapter: 9,
        category: 'Collections',
        title: 'Counter, defaultdict & deque',
        snippet: 'from collections import Counter, defaultdict, deque\nCounter("mississippi").most_common(2)\ng = defaultdict(list)',
        note: 'Standard library `collections` eliminates boilerplate counting/grouping loops.',
      },
    ],
    lessons: [
      {
        id: 'ch9-l1',
        slug: 'lists-tuples-comprehensions',
        lessonNumber: 1,
        title: 'Lists, Tuples, Unpacking & Comprehensions',
        subtitle: 'Transform data in clean 1-liners and avoid shallow-copy traps.',
        duration: '8 min',
        level: 'Intermediate',
        youWillLearn: [
          'List slicing, mutating methods, and shallow vs `copy.deepcopy()`',
          'Tuple immutability and extended unpacking (`first, *rest = items`)',
          'List comprehensions: `[expr for x in seq if cond]`',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Comprehensions',
            tag: 'Pythonic',
            title: 'List Comprehensions: Map + Filter in One Line',
            body: [
              'Instead of creating an empty list `evens = []` and calling `evens.append(...)` inside a `for` loop, Python lets you express "transform + filter" in one readable line: `[n * n for n in nums if n % 2 == 0]`.',
              'Read it left-to-right like English: *"Give me `n * n`, for each `n` in `nums`, only if `n` is even."*',
            ],
            analogy:
              'A list comprehension is like an assembly-line filter in one compact machine: raw numbers go in on the right, the `if` condition filters out unwanted items, and the expression on the left shapes the final output.',
            keyPoints: [
              'Faster and cleaner than manual `.append()` loops.',
              'Works for dicts `{k: v for ...}` and sets `{x for ...}` too!',
            ],
            visual: {
              mode: 'comparison',
              leftTitle: 'Imperative Loop',
              leftCode: 'evens = []\nfor n in range(1, 7):\n    if n % 2 == 0:\n        evens.append(n * n)',
              leftNote: '4 lines, manual append',
              rightTitle: 'List Comprehension',
              rightCode: 'evens = [n * n for n in range(1, 7) if n % 2 == 0]',
              rightNote: '1 clean readable expression -> [4, 16, 36]',
            },
            goodToKnow: 'Use `dict.fromkeys(items)` to remove duplicates while preserving original order!',
            whatChanged: [{ type: 'add', label: 'Comprehension transform' }],
          },
          {
            id: 2,
            shortTitle: 'Unpacking & Deep Copy',
            tag: 'Memory',
            title: 'Extended Unpacking & Shallow vs Deep Copy',
            body: [
              'Tuples are immutable ordered sequences — great for fixed records or returning multiple values. Extended unpacking `head, *tail = [10, 20, 30, 40]` captures `head = 10` and `tail = [20, 30, 40]`.',
              'Warning: `list.copy()` is a **shallow** copy — nested inner lists are still shared! Use `copy.deepcopy()` for nested lists/dicts.',
            ],
            predictQuiz: {
              question: 'Given `a = [[1, 2], [3, 4]]; b = a.copy(); b[0].append(99)`, what is `a[0]`?',
              options: ['[1, 2]', '[1, 2, 99]', 'Raises Error'],
              correctIndex: 1,
              explanation: '`.copy()` only copies the outer list! Both `a[0]` and `b[0]` still point to the same inner list `[1, 2]`.',
            },
            visual: {
              mode: 'memory',
              caption: 'Shallow copy shares nested inner lists; deepcopy clones everything',
              items: [
                { label: 'a[0]', value: '[1, 2, 99]', sub: 'shared in shallow copy', tone: 'red' },
                { label: 'deepcopy(a)[0]', value: '[1, 2]', sub: '100% independent', tone: 'green' },
              ],
            },
            goodToKnow: 'In Python 3, `dict` also preserves insertion order!',
            whatChanged: [{ type: 'highlight', label: 'Shallow vs deep copy' }],
          },
        ],
        presets: [
          {
            id: 'flatten',
            label: '1. Flatten & Chunk (#57, #59)',
            note: 'From Cookbook #57 & #59.',
            code: `nested = [[1, 2], [3, 4], [5]]\nflat = [x for row in nested for x in row]\nprint("Flattened:", flat)\n\nchunks = [flat[i:i+2] for i in range(0, len(flat), 2)]\nprint("Chunks:", chunks)`,
          },
          {
            id: 'second-max',
            label: '2. Second Largest (#48)',
            note: 'From Cookbook #48: Dedup with set, sort, pick [-2].',
            code: `scores = [10, 40, 30, 40, 20]\nprint("Second largest:", sorted(set(scores))[-2])`,
          },
        ],
        challenge: {
          title: 'Try It: Flatten & Filter Even Squares',
          prompt: 'Given `matrix = [[1, 2, 3], [4, 5, 6]]`, use a list comprehension to produce `even_squares` containing the square of every even number (`[4, 16, 36]`).',
          starterCode: `matrix = [[1, 2, 3], [4, 5, 6]]\neven_squares = []\nprint(even_squares)\n`,
          solutionCode: `matrix = [[1, 2, 3], [4, 5, 6]]\neven_squares = [x * x for row in matrix for x in row if x % 2 == 0]`,
          testCode: `assert even_squares == [4, 16, 36], f"Got {even_squares}"`,
          hint: '[x * x for row in matrix for x in row if x % 2 == 0]',
        },
      },
      {
        id: 'ch9-l2',
        slug: 'dicts-sets-collections',
        lessonNumber: 2,
        title: 'Dicts, Sets & the `collections` Powerhouse',
        subtitle: 'O(1) lookups, set algebra, dict merging (`|`), Counter, defaultdict & deque.',
        duration: '8 min',
        level: 'Intermediate',
        youWillLearn: [
          'Safe dict lookups with `.get()`, merging with `d1 | d2`, and dict comprehensions',
          'Set operations: union `|`, intersection `&`, difference `-`, symmetric `^`',
          'Using `Counter`, `defaultdict`, `namedtuple`, and `deque` from `collections`',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Dicts & Sets',
            tag: 'Hash Tables',
            title: 'O(1) Lookups with Dicts & Sets',
            body: [
              'Searching a 1,000,000-item `list` for `"asha@data.in"` forces Python to check items one by one (`O(n)`). Searching a `set` or `dict` jumps straight to the item\'s memory slot using its **hash** (`O(1)` — instant even with millions of entries!).',
              'Use `d.get(key, default)` to look up keys safely without crashing on `KeyError`, and `d1 | d2` (Python 3.9+) to merge two dictionaries cleanly.',
            ],
            analogy:
              'A `list` is like reading a phonebook from page 1 to find a name. A `dict` or `set` is like jumping straight to the exact tab/page using an index.',
            commonMistake:
              'Using `d["missing"]` crashes with `KeyError` if the key doesn\'t exist. Always use `d.get("missing", default_val)` when a key might be absent.',
            visual: {
              mode: 'memory',
              caption: 'Set operations on a = {1, 2, 3} and b = {3, 4}',
              items: [
                { label: 'a | b (Union)', value: '{1, 2, 3, 4}', sub: 'All unique', tone: 'blue' },
                { label: 'a & b (Intersect)', value: '{3}', sub: 'In both', tone: 'green' },
                { label: 'a - b (Diff)', value: '{1, 2}', sub: 'Only in a', tone: 'amber' },
              ],
            },
            goodToKnow: 'Set elements and Dict keys MUST be immutable (hashable), like `str`, `int`, or `tuple` — never a `list`.',
            whatChanged: [{ type: 'add', label: 'Set algebra & dict merge |' }],
          },
          {
            id: 2,
            shortTitle: 'collections',
            tag: 'Stdlib',
            title: 'Counter, defaultdict & deque',
            body: [
              '`Counter(items)` counts frequencies in 1 line and gives `.most_common(k)`.',
              '`defaultdict(list)` auto-initializes missing keys for grouping. `deque` gives O(1) `.appendleft()` and `.popleft()` for queues.',
            ],
            predictQuiz: {
              question: 'What does `Counter("banana")["a"]` return?',
              options: ['3', 'KeyError', '1'],
              correctIndex: 0,
              explanation: '`Counter` counts each character: `a` appears 3 times (`n`: 2, `b`: 1), and missing keys return 0 instead of KeyError!',
            },
            visual: {
              mode: 'pipeline',
              caption: 'Grouping words with defaultdict(list)',
              items: [
                { label: '"apple"', sub: 'key "a"', tone: 'blue' },
                { label: '"avocado"', sub: 'appends to "a"', tone: 'blue' },
                { label: '{"a": ["apple", "avocado"]}', sub: 'grouped', tone: 'green' },
              ],
            },
            goodToKnow: 'Also check out `ChainMap` for layering config dicts (CLI flags > env vars > defaults).',
            whatChanged: [{ type: 'highlight', label: 'Counter & defaultdict grouping' }],
          },
        ],
        presets: [
          {
            id: 'sort-dict',
            label: '1. Sort Dict & Invert (#67, #68)',
            note: 'From Cookbook #67 & #68.',
            code: `sales = {"Pune": 300, "Delhi": 500, "Goa": 100}\nranked = dict(sorted(sales.items(), key=lambda kv: kv[1], reverse=True))\nprint("Ranked:", ranked)\nprint("Top city:", max(sales, key=sales.get))`,
          },
          {
            id: 'group-defaultdict',
            label: '2. Group & Counter (#72, #141)',
            note: 'From Cookbook #72 & #141.',
            code: `from collections import Counter, defaultdict\nprint("Top 2 chars:", Counter("mississippi").most_common(2))\n\ng = defaultdict(list)\nfor w in ["apple", "avocado", "banana", "berry"]:\n    g[w[0]].append(w)\nprint("Grouped:", dict(g))`,
          },
        ],
        challenge: {
          title: 'Try It: Word Frequency & Top Word',
          prompt: 'Write `top_words(text, k)` that splits `text.lower()` into words and returns `Counter(words).most_common(k)`.',
          starterCode: `from collections import Counter\n\ndef top_words(text, k=2):\n    return []\n\nprint(top_words("To be or not to be", 2))\n`,
          solutionCode: `from collections import Counter\n\ndef top_words(text, k=2):\n    return Counter(text.lower().split()).most_common(k)`,
          testCode: `assert top_words("To be or not to be", 2) == [("to", 2), ("be", 2)]`,
          hint: 'Use Counter(text.lower().split()).most_common(k).',
        },
      },
    ],
  },
];
