import type { ChapterData } from '../../types/course';

export const PHASE_5_CHAPTERS: ChapterData[] = [
  {
    number: 16,
    title: 'File Handling, Formats & Error Management',
    phase: 'Production & Concurrency',
    cheatSheet: [
      {
        id: 'ch16-with',
        chapter: 16,
        category: 'Files & JSON',
        title: 'Context-Managed File I/O & JSON',
        snippet: 'from pathlib import Path\nimport json\ntext = Path("data.json").read_text(encoding="utf-8")\ndata = json.loads(text)',
        note: 'Always use `with open(...)` or `pathlib.Path` with explicit `encoding="utf-8"`.',
      },
      {
        id: 'ch16-try',
        chapter: 16,
        category: 'Exceptions',
        title: 'try / except / else / finally',
        snippet: 'try:\n    val = int(raw)\nexcept ValueError as e:\n    print("Bad input:", e)\nelse:\n    print("Valid:", val)\nfinally:\n    print("Always runs")',
        note: 'Never use bare `except:` — always catch specific exception classes.',
      },
    ],
    lessons: [
      {
        id: 'ch16-l1',
        slug: 'files-json-and-exceptions',
        lessonNumber: 1,
        title: 'pathlib, CSV/JSON & Structured Exception Handling',
        subtitle: 'Read/write data files safely and handle errors without swallowing bugs.',
        duration: '8 min',
        level: 'Intermediate',
        youWillLearn: [
          'Why `with open(...)` and `pathlib.Path` guarantee files always close',
          'Parsing & serializing JSON (`json.loads` / `json.dumps`) and CSV (`DictReader`)',
          'The full `try / except / else / finally` flow and Custom Exceptions',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Files & JSON',
            tag: 'Data I/O',
            title: 'Safe File I/O with `with` & `pathlib` + JSON/CSV',
            body: [
              'If you open a file manually with `f = open(...)` and your code crashes before `f.close()`, the file handle stays locked! Using `with open("note.txt", "w", encoding="utf-8") as f:` guarantees Python closes the file automatically even if an error occurs.',
              '`json.loads(text)` parses a JSON string into Python dicts/lists; `json.dumps(obj)` converts Python objects back to JSON. `csv.DictReader` reads CSV rows as clean dictionaries keyed by column header.',
            ],
            analogy:
              'A `with` block (Context Manager) is like a hotel keycard that automatically locks the door behind you when you step out — whether you leave normally or in a hurry.',
            commonMistake:
              'Always pass `encoding="utf-8"` when opening text files! Without it, Windows defaults to `cp1252`, which crashes on emojis or international characters (`UnicodeDecodeError`).',
            visual: {
              mode: 'pipeline',
              caption: 'JSON & File Processing Pipeline',
              items: [
                { label: 'JSON String', sub: '{"age": 28}', tone: 'amber' },
                { label: 'json.loads()', sub: 'parse', tone: 'blue' },
                { label: 'Python dict', sub: 'd["age"] == 28', tone: 'green' },
              ],
            },
            goodToKnow: 'Remember the "s" in `loads`/`dumps` stands for **string** (`load`/`dump` are for file objects).',
            whatChanged: [{ type: 'add', label: 'with-statement & json.loads' }],
          },
          {
            id: 2,
            shortTitle: 'try/except/finally',
            tag: 'Resilience',
            title: 'try / except / else / finally & Custom Exceptions',
            body: [
              '`try` runs risky code. `except ValueError as e:` catches only expected errors. `else` runs ONLY if no exception occurred. `finally` ALWAYS runs (cleanup).',
              'Define domain errors cleanly with `class LowBalanceError(Exception): pass` and `raise LowBalanceError("...")`.',
            ],
            predictQuiz: {
              question: 'In `try: x = 10 / 2  except ZeroDivisionError: print("E")  else: print("OK")  finally: print("F")`, what prints?',
              options: ['E then F', 'OK then F', 'Only OK'],
              correctIndex: 1,
              explanation: 'No error occurred, so `except` is skipped, `else` prints `"OK"`, and `finally` always prints `"F"`.',
            },
            visual: {
              mode: 'scopes',
              caption: 'Exception Handling Flow',
              items: [
                { label: 'try:', value: 'Run risky code', tone: 'blue' },
                { label: 'except SpecificError:', value: 'Runs ONLY on matching error', tone: 'red' },
                { label: 'else:', value: 'Runs ONLY if try succeeded', tone: 'green' },
                { label: 'finally:', value: 'ALWAYS runs (cleanup)', tone: 'purple' },
              ],
            },
            goodToKnow: 'Never write bare `except:` — it catches `KeyboardInterrupt` and hides real bugs!',
            whatChanged: [{ type: 'highlight', label: 'Full try/except/else/finally flow' }],
          },
        ],
        presets: [
          {
            id: 'json-csv',
            label: '1. JSON & CSV DictReader (#146)',
            note: 'From Cookbook #146 + CSV DictReader in memory.',
            code: `import json, csv, io\n\npayload = '{"name": "Asha", "skills": ["Python", "SQL"]}'\nuser = json.loads(payload)\nprint("User:", user["name"], "| JSON:", json.dumps(user))\n\ncsv_text = "name,dept\\nRavi,Data\\nAsha,AI"\nfor row in csv.DictReader(io.StringIO(csv_text)):\n    print("Row:", row)`,
          },
          {
            id: 'custom-exc',
            label: '2. Custom Exception (#137)',
            note: 'From Cookbook #137.',
            code: `class LowBalance(Exception):\n    pass\n\ndef withdraw(bal, amt):\n    if amt > bal:\n        raise LowBalance(f"Need {amt}, only have {bal}")\n    return bal - amt\n\ntry:\n    withdraw(300, 500)\nexcept LowBalance as e:\n    print("Blocked:", e)`,
          },
        ],
        challenge: {
          title: 'Try It: Safe JSON Integer Extractor',
          prompt: 'Write `extract_age(json_str)` that parses `json_str` with `json.loads`, reads `"age"`, converts it with `int()`, and returns `None` if `json.JSONDecodeError`, `KeyError`, `ValueError`, or `TypeError` occurs.',
          starterCode: `import json\n\ndef extract_age(json_str):\n    return None\n\nprint(extract_age('{"age": "28"}'))\nprint(extract_age('bad json'))\n`,
          solutionCode: `import json\n\ndef extract_age(json_str):\n    try:\n        data = json.loads(json_str)\n        return int(data["age"])\n    except (json.JSONDecodeError, KeyError, ValueError, TypeError):\n        return None`,
          testCode: `assert extract_age('{"age": "28"}') == 28\nassert extract_age('{"age": 35}') == 35\nassert extract_age('bad json') is None\nassert extract_age('{"name": "Asha"}') is None\nassert extract_age('{"age": "abc"}') is None`,
          hint: 'Catch `(json.JSONDecodeError, KeyError, ValueError, TypeError)` in one except tuple.',
        },
      },
      {
        id: 'ch16-l2',
        slug: 'consuming-rest-apis',
        lessonNumber: 2,
        title: 'Consuming REST APIs (HTTP, Headers, JSON & Timeouts)',
        subtitle: 'Call external REST APIs cleanly with query params, auth headers, status checks, and timeouts.',
        duration: '8 min',
        level: 'Intermediate',
        youWillLearn: [
          'How REST APIs work: HTTP methods (GET/POST), headers, query params, and status codes',
          'Using `requests` (and built-in `urllib.request`) with `timeout=` and `raise_for_status()`',
          'Parsing nested JSON API responses safely and handling rate limits / network errors',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'HTTP Request/Response',
            tag: 'REST APIs',
            title: 'Anatomy of a Python REST API Call',
            body: [
              'Most professional Python scripts talk to external services (Stripe, Jira, OpenAI, internal microservices) over HTTP using JSON.',
              'Always pass `timeout=10` so a hung server never freezes your script forever, and check `resp.raise_for_status()` before calling `resp.json()`.',
            ],
            codeSnippet: 'import requests\nresp = requests.get("https://api.example.com/users", params={"role": "dev"}, timeout=10)\nresp.raise_for_status()\ndata = resp.json()',
            visual: {
              mode: 'pipeline',
              caption: 'Production-safe REST API call flow',
              items: [
                { label: 'GET + Params + Headers', sub: 'timeout=10', tone: 'blue' },
                { label: 'Status Check', sub: '200 OK vs 4xx/5xx', tone: 'amber' },
                { label: 'resp.json()', sub: 'Python dict/list', tone: 'green' },
              ],
            },
            goodToKnow: 'In `requests`, pass query params via `params={...}` instead of string-concatenating `?a=1&b=2` — `requests` URL-encodes values safely for you.',
            whatChanged: [{ type: 'add', label: 'REST request/response lifecycle' }],
          },
          {
            id: 2,
            shortTitle: 'Auth & Error Handling',
            tag: 'Production',
            title: 'Bearer Tokens, Retries & `urllib.request`',
            body: [
              'APIs typically authenticate via `headers={"Authorization": f"Bearer {token}"}` — never hardcode tokens in source code; read them from `os.environ`.',
              'When you have zero third-party packages available, Python’s built-in `urllib.request` + `urllib.parse` + `json` works out of the box.',
            ],
            predictQuiz: {
              question: 'Why should you ALWAYS pass `timeout=...` to `requests.get()` in production?',
              options: [
                'To make the JSON parse faster',
                'Without a timeout, a stalled server can hang your Python process indefinitely',
                'It is required for HTTPS',
              ],
              correctIndex: 1,
              explanation: '`requests` has no default timeout (`None`), meaning a slow or unresponsive endpoint can block your worker forever!',
            },
            visual: {
              mode: 'memory',
              caption: 'Common HTTP Status Codes in API Clients',
              items: [
                { label: '200 / 201', value: 'Success', sub: 'Parse resp.json()', tone: 'green' },
                { label: '401 / 403', value: 'Auth Error', sub: 'Check Bearer token', tone: 'red' },
                { label: '429 / 503', value: 'Rate Limit / Busy', sub: 'Backoff & retry', tone: 'amber' },
              ],
            },
            goodToKnow: 'In `urllib.request`, wrap `urllib.request.urlopen(req, timeout=10)` in `with` and catch `urllib.error.HTTPError`.',
            whatChanged: [{ type: 'highlight', label: 'Auth headers & timeout guard' }],
          },
        ],
        presets: [
          {
            id: 'rest-client',
            label: '1. REST URL Builder & Mock Client',
            note: 'Build URLs safely with urllib.parse and parse a realistic REST API JSON payload.',
            code: `import json\nfrom urllib.parse import urlencode\n\nparams = urlencode({"status": "active", "limit": 2})\nurl = f"https://api.example.com/v1/orders?{params}"\nprint("Request URL:", url)\n\n# Simulated API JSON response\napi_body = '{"count": 2, "items": [{"id": 101, "total": 450}, {"id": 102, "total": 800}]}'\ndata = json.loads(api_body)\nprint("Order IDs:", [item["id"] for item in data["items"]])`,
          },
        ],
        challenge: {
          title: 'Try It: REST API Pagination & Error Handler',
          prompt: 'Write `fetch_all_users(fetch_page_fn)` where `fetch_page_fn(page)` returns a dict `{"users": [...], "has_next": bool}`. Loop starting at `page = 1`, collect all users into one flat list, and stop when `has_next` is `False`.',
          starterCode: `def fetch_all_users(fetch_page_fn):\n    all_users = []\n    page = 1\n    # Loop until has_next is False\n    return all_users\n\npages = {\n    1: {"users": ["Asha", "Ravi"], "has_next": True},\n    2: {"users": ["Zoe"], "has_next": False},\n}\nprint(fetch_all_users(lambda p: pages[p]))\n`,
          solutionCode: `def fetch_all_users(fetch_page_fn):\n    all_users = []\n    page = 1\n    while True:\n        data = fetch_page_fn(page)\n        all_users.extend(data.get("users", []))\n        if not data.get("has_next"):\n            break\n        page += 1\n    return all_users`,
          testCode: `pages = {1: {"users": ["Asha", "Ravi"], "has_next": True}, 2: {"users": ["Zoe"], "has_next": False}}\nassert fetch_all_users(lambda p: pages[p]) == ["Asha", "Ravi", "Zoe"]`,
          hint: 'Use `while True:`, extend `all_users`, break if `not data.get("has_next")`, else increment `page += 1`.',
        },
      },
    ],
  },
  {
    number: 17,
    title: 'Advanced Idioms: Decorators, Generators & Regex',
    phase: 'Production & Concurrency',
    cheatSheet: [
      {
        id: 'ch17-dec',
        chapter: 17,
        category: 'Decorators',
        title: 'Decorator Template with @wraps',
        snippet: 'from functools import wraps\ndef log(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper',
        note: 'Always use `@wraps(fn)` so the decorated function keeps its `__name__` and `__doc__`.',
      },
      {
        id: 'ch17-gen',
        chapter: 17,
        category: 'Generators',
        title: 'Lazy Generator (yield)',
        snippet: 'def squares(n):\n    for i in range(n):\n        yield i * i\nsum(x * x for x in range(1_000_000))  # O(1) memory!',
        note: 'Generators produce items one-by-one without storing millions of items in RAM.',
      },
    ],
    lessons: [
      {
        id: 'ch17-l1',
        slug: 'decorators-and-context-managers',
        lessonNumber: 1,
        title: 'Decorators, functools.wraps & Context Managers',
        subtitle: 'Wrap cross-cutting behavior (logging, retries, timing) cleanly without touching business logic.',
        duration: '9 min',
        level: 'Advanced',
        youWillLearn: [
          'How `@decorator` syntax wraps a function around another function',
          'Why `@functools.wraps(func)` preserves metadata (`__name__`, `__doc__`)',
          'Building custom context managers with `@contextlib.contextmanager`',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Decorator Onion',
            tag: 'Decorators',
            title: 'What `@my_decorator` actually does',
            body: [
              'Writing `@log` above `def greet():` is pure syntactic sugar for `greet = log(greet)`. Python passes your original function into `log()`, which returns a new `wrapper(*args, **kwargs)` function that adds behavior before/after calling `func()`.',
              'Because `wrapper` replaces `greet`, you add `@functools.wraps(func)` on `wrapper` so `greet.__name__` and its docstring stay intact.',
            ],
            analogy:
              'A decorator is like gift-wrapping a box: the original gift (`func`) stays completely untouched inside, while the wrapping paper (`wrapper`) adds logging, timing, or auth checks around the outside.',
            keyPoints: [
              'Decorators rely on functions being first-class objects + closures.',
              'Always accept `(*args, **kwargs)` in `wrapper` so your decorator works on ANY function signature.',
            ],
            visual: {
              mode: 'scopes',
              caption: 'Onion layers when calling a decorated function',
              items: [
                { label: '1. Outer: wrapper(*args, **kwargs)', value: 'Logs start / checks auth', tone: 'purple' },
                { label: '2. Inner: func(*args, **kwargs)', value: 'Runs original business logic', tone: 'green' },
                { label: '3. Outer resumes', value: 'Logs end & returns result', tone: 'purple' },
              ],
            },
            goodToKnow: 'Always decorate `wrapper` with `@functools.wraps(func)` so `greet.__name__` stays `"greet"` instead of `"wrapper"`.',
            whatChanged: [{ type: 'add', label: 'Wrapper onion layers' }],
          },
          {
            id: 2,
            shortTitle: '@contextmanager',
            tag: 'Resources',
            title: 'Custom Context Managers (`with`)',
            body: [
              'Any class with `__enter__` and `__exit__` works with `with`. Even simpler: write a generator function with `@contextmanager`!',
              'Code before `yield` runs on enter; code after `yield` (inside `try...finally`) runs on exit.',
            ],
            predictQuiz: {
              question: 'Without `@functools.wraps(fn)`, what does `greet.__name__` print after decorating `greet`?',
              options: ['"greet"', '"wrapper" (the inner function name)', 'None'],
              correctIndex: 1,
              explanation: 'Because the decorator returns `wrapper`, `greet` now points to `wrapper` unless `@wraps(fn)` copies the metadata.',
            },
            visual: {
              mode: 'pipeline',
              caption: '@contextmanager lifecycle',
              items: [
                { label: 'Before yield', sub: '__enter__ setup', tone: 'blue' },
                { label: 'with body', sub: 'your code runs', tone: 'green' },
                { label: 'After yield', sub: '__exit__ cleanup', tone: 'amber' },
              ],
            },
            goodToKnow: '`@functools.lru_cache(None)` is a built-in decorator that caches function results automatically!',
            whatChanged: [{ type: 'highlight', label: 'Context manager yield split' }],
          },
        ],
        presets: [
          {
            id: 'dec-wraps',
            label: '1. Logging Decorator + @wraps (#133)',
            note: 'From Cookbook #133.',
            code: `from functools import wraps\n\ndef log_call(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(f"Calling {fn.__name__}{args}")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    """Add two numbers."""\n    return a + b\n\nprint("Result:", add(10, 20), "| Name:", add.__name__)`,
          },
          {
            id: 'ctx-mgr',
            label: '2. @contextmanager (#135)',
            note: 'From Cookbook #135.',
            code: `from contextlib import contextmanager\n\n@contextmanager\ndef tag(name):\n    print(f"<{name}>")\n    yield\n    print(f"</{name}>")\n\nwith tag("strong"):\n    print("Python Mastery")`,
          },
        ],
        challenge: {
          title: 'Try It: Build an @uppercase_result Decorator',
          prompt: 'Write a decorator `uppercase_result(fn)` (using `@wraps(fn)`) that calls `fn(*args, **kwargs)` and returns `.upper()` on the string result.',
          starterCode: `from functools import wraps\n\ndef uppercase_result(fn):\n    # Return wrapper using @wraps(fn)\n    return fn\n\n@uppercase_result\ndef greet(name):\n    """Greet user."""\n    return f"hello {name}"\n\nprint(greet("asha"), greet.__name__)\n`,
          solutionCode: `from functools import wraps

def uppercase_result(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs).upper()
    return wrapper

@uppercase_result
def greet(name):
    """Greet user."""
    return f"hello {name}"

print(greet("asha"), greet.__name__)`,
          testCode: `assert greet("asha") == "HELLO ASHA"\nassert greet.__name__ == "greet"`,
          hint: 'Define `wrapper(*args, **kwargs)` with `@wraps(fn)` and return `fn(*args, **kwargs).upper()`.',
        },
      },
      {
        id: 'ch17-l2',
        slug: 'generators-itertools-regex',
        lessonNumber: 2,
        title: 'Generators (yield), itertools & Regular Expressions',
        subtitle: 'Process gigabyte streams in O(1) RAM and extract patterns with `re`.',
        duration: '8 min',
        level: 'Advanced',
        youWillLearn: [
          'How `yield` pauses a function and resumes on the next `next()` call',
          'Generator expressions `(x*x for x in ...)` vs list comprehensions `[...]`',
          'Regex essentials: `re.findall()`, `re.fullmatch()`, `re.sub()`, and `re.compile()`',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Lazy yield',
            tag: 'Memory',
            title: 'Generators: Compute one item at a time with `yield`',
            body: [
              'A list comprehension `[x * x for x in range(1_000_000)]` builds and stores all 1,000,000 numbers in RAM immediately. A **generator** `(x * x for x in range(1_000_000))` or a function using `yield` computes **one item at a time**, pausing between items!',
              'This lets you stream multi-gigabyte log files or database rows using almost zero memory (~200 bytes).',
            ],
            analogy:
              'A `list` is like baking and plating all 1,000 pancakes before serving customer #1. A **generator (`yield`)** is like a chef making each pancake fresh only when the customer asks for the next one.',
            commonMistake:
              'Generators and iterators are **one-time use**! Once you loop through a generator (`list(gen)`), it is exhausted and looping a second time yields nothing.',
            visual: {
              mode: 'comparison',
              leftTitle: 'List [ ... ] (Eager)',
              leftCode: 'nums = [x*x for x in range(10**6)]',
              leftNote: '~8 MB+ RAM allocated immediately',
              rightTitle: 'Generator ( ... ) (Lazy)',
              rightCode: 'nums = (x*x for x in range(10**6))',
              rightNote: '~200 bytes RAM — yields 1 item at a time!',
            },
            goodToKnow: 'Use `yield from sub_gen` to delegate cleanly to another generator.',
            whatChanged: [{ type: 'add', label: 'O(1) memory lazy evaluation' }],
          },
          {
            id: 2,
            shortTitle: 'Regex (re)',
            tag: 'Patterns',
            title: 'Pattern Matching with `re`',
            body: [
              'Always use raw strings `r"..."` for regex patterns! Key functions: `re.search()` (anywhere), `re.fullmatch()` (entire string), `re.findall()` (all matches), and `re.sub()` (replace).',
              'Use `re.compile()` if you apply the same pattern inside a loop.',
            ],
            predictQuiz: {
              question: 'What is the difference between `re.match(r"\\d+", "abc123")` and `re.search(r"\\d+", "abc123")`?',
              options: [
                'Both find "123"',
                're.match returns None (only checks start); re.search finds "123"',
                're.search raises ValueError',
              ],
              correctIndex: 1,
              explanation: '`re.match` only anchors at the beginning of the string; `re.search` scans anywhere in the string!',
            },
            visual: {
              mode: 'pipeline',
              caption: 're.findall(r"[\\w.]+@\\w+\\.\\w+", text)',
              items: [
                { label: '"mail asha@data.in..."', sub: 'raw text', tone: 'amber' },
                { label: 're.findall()', sub: 'regex scan', tone: 'blue' },
                { label: "['asha@data.in', 'ravi@corp.com']", sub: 'extracted', tone: 'green' },
              ],
            },
            goodToKnow: 'Use non-capturing groups `(?:...)` when you need grouping without capturing into `.groups()`.',
            whatChanged: [{ type: 'highlight', label: 'match vs search vs findall' }],
          },
        ],
        presets: [
          {
            id: 'gen-regex',
            label: '1. Generators & Regex (#131, #144)',
            note: 'From Cookbook #131 & #144.',
            code: `import re\n\n# Generator expression: O(1) memory\ntotal = sum(x * x for x in range(1000))\nprint("Sum of squares:", total)\n\nemails = re.findall(r"[\\w.]+@\\w+\\.\\w+", "Contact asha@data.in or ravi@corp.com")\nprint("Emails:", emails)`,
          },
        ],
        challenge: {
          title: 'Try It: Even Fibonacci Generator',
          prompt: 'Write a generator function `even_fibs(limit)` that yields Fibonacci numbers `<= limit` that are even (e.g. for limit=40: `0, 2, 8, 34`).',
          starterCode: `def even_fibs(limit):\n    a, b = 0, 1\n    while a <= limit:\n        # yield a if even\n        a, b = b, a + b\n\nprint(list(even_fibs(40)))\n`,
          solutionCode: `def even_fibs(limit):\n    a, b = 0, 1\n    while a <= limit:\n        if a % 2 == 0:\n            yield a\n        a, b = b, a + b`,
          testCode: `import inspect\nassert inspect.isgeneratorfunction(even_fibs), "Must use yield!"\nassert list(even_fibs(40)) == [0, 2, 8, 34]`,
          hint: 'Add `if a % 2 == 0: yield a` inside the while loop.',
        },
      },
    ],
  },
  {
    number: 18,
    title: 'Concurrency: Threading, Multiprocessing & Asyncio',
    phase: 'Production & Concurrency',
    cheatSheet: [
      {
        id: 'ch18-conc',
        chapter: 18,
        category: 'Concurrency',
        title: 'Choosing the Right Model',
        snippet: '# I/O-bound (many network/API calls): asyncio or ThreadPoolExecutor\n# CPU-bound (heavy math/images):     ProcessPoolExecutor\nresults = await asyncio.gather(task1(), task2())',
        note: 'Never run long blocking CPU code directly inside an `async def` event loop.',
      },
    ],
    lessons: [
      {
        id: 'ch18-l1',
        slug: 'threading-multiprocessing-asyncio',
        lessonNumber: 1,
        title: 'Threading, Multiprocessing & Asyncio Event Loops',
        subtitle: 'Pick the right concurrency model for I/O-bound vs CPU-bound workloads.',
        duration: '9 min',
        level: 'Advanced',
        youWillLearn: [
          'I/O-bound vs CPU-bound workloads (and why Python’s GIL matters)',
          'Preventing Race Conditions with `threading.Lock` & `ThreadPoolExecutor`',
          'Non-blocking `async def`, `await`, `asyncio.gather()`, and `async with`',
        ],
        steps: [
          {
            id: 1,
            shortTitle: '3 Models Compared',
            tag: 'Architecture',
            title: 'Threading vs Multiprocessing vs Asyncio',
            body: [
              'Standard Python (CPython) has a **Global Interpreter Lock (GIL)** that allows only one thread to run Python bytecode at a time. Because of this, **Threading** & **Asyncio** shine for **I/O-bound** waiting (calling REST APIs, querying DBs, reading disks), while **Multiprocessing** spawns separate OS processes for **CPU-bound** number crunching.',
              'The `concurrent.futures` module gives you a clean, identical API for both: `ThreadPoolExecutor` (threads) and `ProcessPoolExecutor` (CPU cores).',
            ],
            analogy:
              'I/O-bound concurrency is like one chef boiling 5 pots of water at once (waiting is free!). CPU-bound multiprocessing is like hiring 5 chefs so 5 people can chop onions simultaneously.',
            keyPoints: [
              'I/O-bound (network/API/DB) → `asyncio` or `ThreadPoolExecutor`.',
              'CPU-bound (image/video/math loops) → `ProcessPoolExecutor`.',
            ],
            visual: {
              mode: 'memory',
              caption: 'Concurrency Decision Matrix',
              items: [
                { label: 'threading', value: 'I/O-bound (blocking)', sub: 'Shared memory · Use Lock', tone: 'blue' },
                { label: 'multiprocessing', value: 'CPU-bound', sub: 'Separate processes · No GIL', tone: 'amber' },
                { label: 'asyncio', value: 'High-scale I/O', sub: '1 thread · Event Loop', tone: 'green' },
              ],
            },
            goodToKnow: 'When threads share a counter, always protect updates with `with lock:` to avoid race conditions.',
            whatChanged: [{ type: 'add', label: '3 concurrency models mapped' }],
          },
          {
            id: 2,
            shortTitle: 'asyncio Event Loop',
            tag: 'Asyncio',
            title: 'How `async`, `await`, and `asyncio.gather()` work',
            body: [
              'Calling an `async def` function returns a **coroutine**. `await` pauses that coroutine while waiting for I/O, letting the Event Loop run other tasks concurrently!',
              '`asyncio.gather(t1(), t2())` runs multiple coroutines concurrently and collects all results.',
            ],
            predictQuiz: {
              question: 'If two `async` tasks each `await asyncio.sleep(1)` via `asyncio.gather(t1(), t2())`, how long does it take?',
              options: ['~2 seconds (sequential)', '~1 second (concurrent)', '0 seconds'],
              correctIndex: 1,
              explanation: 'While Task 1 awaits sleep(1), the Event Loop immediately runs Task 2, so both finish in ~1 second!',
            },
            visual: {
              mode: 'pipeline',
              caption: 'Event Loop multiplexing 2 async tasks on 1 thread',
              items: [
                { label: 'Task 1 starts', sub: 'awaits I/O', tone: 'blue' },
                { label: 'Task 2 runs', sub: 'while T1 waits', tone: 'purple' },
                { label: 'gather() done', sub: 'both results ready', tone: 'green' },
              ],
            },
            goodToKnow: 'Async context managers use `async with` and define `__aenter__` / `__aexit__`.',
            whatChanged: [{ type: 'highlight', label: 'asyncio.gather() concurrency' }],
          },
        ],
        presets: [
          {
            id: 'async-gather',
            label: '1. Coroutines & Task Creation',
            note: 'Inspect coroutines and run concurrent ThreadPoolExecutor tasks in Python.',
            code: `import asyncio\nfrom concurrent.futures import ThreadPoolExecutor\n\nasync def fetch(name):\n    await asyncio.sleep(0.01)\n    return f"{name}: ok"\n\ncoro = fetch("Users")\nprint("Is coroutine?", asyncio.iscoroutine(coro))\ncoro.close()\n\ndef square(x): return x * x\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    print("Pool results:", list(pool.map(square, [2, 4, 6])))`,
          },
        ],
        challenge: {
          title: 'Try It: Concurrent Batch Processor + Lock-Safe Counter',
          prompt: 'Write `run_batch(fn, items)` using `concurrent.futures.ThreadPoolExecutor` to apply `fn` across `items` and return the results as a `list`. Also write `safe_increment(lock, counter_dict)` that acquires `lock` (`with lock:`) and increments `counter_dict["count"]` by 1.',
          starterCode: `from concurrent.futures import ThreadPoolExecutor\nimport threading\n\ndef run_batch(fn, items):\n    return []\n\ndef safe_increment(lock, counter_dict):\n    pass\n\nprint(run_batch(lambda x: x * 10, [1, 2, 3]))\n`,
          solutionCode: `from concurrent.futures import ThreadPoolExecutor\nimport threading\n\ndef run_batch(fn, items):\n    with ThreadPoolExecutor() as pool:\n        return list(pool.map(fn, items))\n\ndef safe_increment(lock, counter_dict):\n    with lock:\n        counter_dict["count"] += 1`,
          testCode: `import threading\nassert run_batch(lambda x: x * 10, [1, 2, 3]) == [10, 20, 30]\nd = {"count": 0}\nlk = threading.Lock()\nsafe_increment(lk, d)\nsafe_increment(lk, d)\nassert d["count"] == 2`,
          hint: 'Use `with ThreadPoolExecutor() as pool: return list(pool.map(fn, items))` and `with lock: counter_dict["count"] += 1`.',
        },
      },
    ],
  },
  {
    number: 19,
    title: 'Production Engineering: Testing, Typing, Logging & SQLite',
    phase: 'Production & Concurrency',
    cheatSheet: [
      {
        id: 'ch19-test',
        chapter: 19,
        category: 'Testing',
        title: 'Unit Testing & Mocking',
        snippet: 'from unittest.mock import patch\nwith patch("mod.fetch_api", return_value={"ok": True}):\n    assert process() is True',
        note: 'Mock external HTTP/DB calls so unit tests stay fast, deterministic, and offline.',
      },
      {
        id: 'ch19-type',
        chapter: 19,
        category: 'Typing',
        title: 'Modern Python 3.10+ Type Hints',
        snippet: 'def find_user(uid: int) -> dict[str, str] | None:\n    ...',
        note: 'Use `|` for unions and `list[T]` / `dict[K, V]` directly without importing List/Dict.',
      },
      {
        id: 'ch19-sql',
        chapter: 19,
        category: 'SQLite & Logs',
        title: 'Parameterized SQLite & Structured Logging',
        snippet: 'cur.execute("SELECT * FROM users WHERE id = ?", (user_id,))\nlogger.info("Loaded user %s", user_id)',
        note: 'NEVER format SQL strings with f-strings — always pass `?` parameters as a tuple.',
      },
    ],
    lessons: [
      {
        id: 'ch19-l1',
        slug: 'testing-mocking-and-type-hints',
        lessonNumber: 1,
        title: 'Unit Testing, Mocking & Modern Type Hints',
        subtitle: 'Write reliable test suites with unittest/pytest patterns and catch bugs early with type annotations.',
        duration: '9 min',
        level: 'Advanced',
        youWillLearn: [
          'Structuring unit tests (Arrange → Act → Assert) and testing expected exceptions',
          'Isolating external APIs and clocks using `unittest.mock.MagicMock` & `patch`',
          'Modern type hints (`list[str]`, `str | None`, `TypedDict`, `Protocol`)',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Testing & Mocking',
            tag: 'Quality',
            title: 'Test Behavior & Mock External Dependencies',
            body: [
              'Every production Python function needs automated tests covering three cases: the happy path, edge cases (empty lists, zero), and expected errors (`assertRaises`).',
              'When your function calls an external REST API or database, you don\'t want tests to hit the real network or charge a credit card! Use `unittest.mock.MagicMock` or `patch` to swap the external call with a fast, predictable fake.',
            ],
            analogy:
              'Mocking is like testing a car\'s dashboard speedometer on a roller rig inside a garage — you can test 120 km/h behavior safely without actually driving on a highway.',
            keyPoints: [
              'Follow **Arrange → Act → Assert** in every unit test.',
              'Use `with self.assertRaises(ValueError):` (or `pytest.raises`) to verify invalid inputs are rejected.',
            ],
            visual: {
              mode: 'pipeline',
              caption: 'Arrange → Act → Assert with Mocked API',
              items: [
                { label: 'patch(api_call)', sub: 'fake response', tone: 'purple' },
                { label: 'Run function', sub: 'Act', tone: 'blue' },
                { label: 'assert result', sub: 'Verify behavior', tone: 'green' },
              ],
            },
            goodToKnow: 'In `pytest`, `with pytest.raises(ValueError):` is the concise equivalent of `unittest.TestCase.assertRaises`.',
            whatChanged: [{ type: 'add', label: 'Unit testing & mock isolation' }],
          },
          {
            id: 2,
            shortTitle: 'Modern Type Hints',
            tag: 'Static Safety',
            title: 'Type Hints, `|` Unions, `TypedDict` & `Protocol`',
            body: [
              'Python 3.10+ supports clean built-in generics (`list[int]`, `dict[str, float]`) and `X | None` instead of `Optional[X]`.',
              'Use `TypedDict` to type-check JSON dictionary shapes, and `Protocol` to define structural duck-typed interfaces without requiring inheritance.',
            ],
            predictQuiz: {
              question: 'Does Python raise a TypeError at runtime if you call `def add(a: int, b: int) -> int:` with `"x", "y"`?',
              options: [
                'Yes — Python rejects wrong type hints automatically',
                'No — type hints are metadata checked by IDEs/mypy/pyright, not enforced at runtime',
                'Only in Python 3.12+',
              ],
              correctIndex: 1,
              explanation: 'Type hints are stored in `__annotations__` for static tools (`mypy`, `pyright`, VS Code) and libraries like Pydantic/FastAPI.',
            },
            visual: {
              mode: 'memory',
              caption: 'Modern Python 3.10+ Type Annotations',
              items: [
                { label: 'ids: list[int]', value: '[101, 102]', sub: 'Built-in generic', tone: 'blue' },
                { label: 'email: str | None', value: 'None', sub: 'Union syntax', tone: 'amber' },
                { label: 'class User(TypedDict)', value: '{"name": str}', sub: 'Dict schema', tone: 'green' },
              ],
            },
            goodToKnow: 'Tools like `ruff` and `pyright` run in milliseconds in CI to catch type errors before deployment.',
            whatChanged: [{ type: 'highlight', label: 'Static type contracts' }],
          },
        ],
        presets: [
          {
            id: 'mock-test',
            label: '1. unittest + MagicMock',
            note: 'Run real unittest + MagicMock directly in the browser.',
            code: `import unittest
from unittest.mock import MagicMock

def get_discounted_price(fetch_price, item_id):
    return round(fetch_price(item_id) * 0.8, 2)

class TestPricing(unittest.TestCase):
    def test_discount(self):
        fake_api = MagicMock(return_value=500)
        self.assertEqual(get_discounted_price(fake_api, "SKU-1"), 400.0)
        fake_api.assert_called_once_with("SKU-1")

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestPricing)
res = unittest.TextTestRunner(verbosity=2).run(suite)
print("Passed:", res.wasSuccessful())`,
          },
          {
            id: 'typed-proto',
            label: '2. TypedDict & Protocol',
            note: 'Inspect TypedDict and Protocol annotations.',
            code: `from typing import Protocol, TypedDict

class Invoice(TypedDict):
    id: str
    total: float

class Printable(Protocol):
    def render(self) -> str: ...

def summarize(inv: Invoice) -> str:
    return f"{inv['id']}: {inv['total']:.2f}"

print(summarize({"id": "INV-9", "total": 1250.5}))`,
          },
        ],
        challenge: {
          title: 'Try It: Write a Unit Test Suite with Mock',
          prompt: 'Given `notify_if_low(fetch_stock, sku, threshold=5)` which calls `fetch_stock(sku)` and returns `"LOW"` if `< threshold` else `"OK"` (raising `ValueError` if stock `< 0`), write a `unittest.TestCase` subclass `TestStock` with two test methods `test_low_and_ok` and `test_negative_raises` using `MagicMock`.',
          starterCode: `import unittest
from unittest.mock import MagicMock

def notify_if_low(fetch_stock, sku, threshold=5):
    qty = fetch_stock(sku)
    if qty < 0:
        raise ValueError("negative stock")
    return "LOW" if qty < threshold else "OK"

class TestStock(unittest.TestCase):
    def test_low_and_ok(self):
        pass

    def test_negative_raises(self):
        pass
`,
          solutionCode: `import unittest
from unittest.mock import MagicMock

def notify_if_low(fetch_stock, sku, threshold=5):
    qty = fetch_stock(sku)
    if qty < 0:
        raise ValueError("negative stock")
    return "LOW" if qty < threshold else "OK"

class TestStock(unittest.TestCase):
    def test_low_and_ok(self):
        self.assertEqual(notify_if_low(MagicMock(return_value=2), "A1"), "LOW")
        self.assertEqual(notify_if_low(MagicMock(return_value=10), "A1"), "OK")

    def test_negative_raises(self):
        with self.assertRaises(ValueError):
            notify_if_low(MagicMock(return_value=-1), "A1")`,
          testCode: `import unittest
res = unittest.TextTestRunner(verbosity=0).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestStock))
assert res.wasSuccessful() and res.testsRun >= 2`,
          hint: 'Use `self.assertEqual(...)` and `with self.assertRaises(ValueError):` with `MagicMock(return_value=...)`.',
        },
      },
      {
        id: 'ch19-l2',
        slug: 'logging-sqlite-and-config',
        lessonNumber: 2,
        title: 'Structured Logging, SQLite & Environment Config',
        subtitle: 'Replace print() with logging, query SQLite safely with ?, and keep secrets in env vars.',
        duration: '8 min',
        level: 'Advanced',
        youWillLearn: [
          'Why `logging` (levels, timestamps, formatters) replaces `print()` in real apps',
          'Using built-in `sqlite3` with context managers and `?` parameterized queries',
          'Reading secrets safely from `os.environ` instead of hardcoding API keys',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Logging vs print()',
            tag: 'Observability',
            title: 'Production Observability with `logging`',
            body: [
              '`print()` is great for quick experiments, but in production apps it has no timestamps, no severity levels, and no way to turn noisy debug output off without editing code. Python\'s built-in `logging` module gives you `DEBUG`, `INFO`, `WARNING`, `ERROR`, and `CRITICAL`.',
              'Use lazy `%s` placeholders (`logger.info("User %s logged in", uid)`) instead of f-strings so Python skips formatting when `INFO` is filtered out.',
            ],
            analogy:
              'Think of `logging` like a flight black box recorder with severity tags: routine `DEBUG` chatter stays off in production, while `WARNING` and `ERROR` alerts are always recorded with exact timestamps.',
            visual: {
              mode: 'pipeline',
              caption: 'Severity filtering in Python logging',
              items: [
                { label: 'DEBUG (10)', sub: 'Dev traces', tone: 'default', active: false },
                { label: 'INFO (20)', sub: 'Normal events', tone: 'blue' },
                { label: 'WARNING (30)', sub: 'Recoverable', tone: 'amber' },
                { label: 'ERROR (40)', sub: 'Action needed', tone: 'red' },
              ],
            },
            goodToKnow: 'Never log passwords, tokens, or credit card numbers — even at DEBUG level.',
            whatChanged: [{ type: 'add', label: 'Structured log levels' }],
          },
          {
            id: 2,
            shortTitle: 'SQLite & Config',
            tag: 'Data & Security',
            title: 'Parameterized `sqlite3` Queries & `os.environ`',
            body: [
              'Python ships with `sqlite3` built in. Always pass user values via `?` placeholders (`cur.execute("SELECT * FROM users WHERE name = ?", (name,))`) — NEVER f-strings, which open SQL injection vulnerabilities.',
              'Read secrets/config via `os.environ.get("API_KEY")` (or `.env` / `pyproject.toml` in local projects).',
            ],
            predictQuiz: {
              question: 'Why must you use `cur.execute("SELECT * FROM users WHERE id = ?", (uid,))` instead of an f-string?',
              options: [
                'f-strings are slower',
                'Parameterized ? queries prevent SQL injection attacks and handle quoting safely',
                'SQLite does not support strings',
              ],
              correctIndex: 1,
              explanation: 'SQLite binds `?` parameters safely as data, making SQL injection impossible!',
            },
            visual: {
              mode: 'comparison',
              leftTitle: 'Vulnerable SQL Injection',
              leftCode: 'cur.execute(f"SELECT * FROM u WHERE name=\'{name}\'")',
              leftNote: 'Input "\' OR \'1\'=\'1" leaks all rows!',
              rightTitle: 'Safe Parameterized Query',
              rightCode: 'cur.execute("SELECT * FROM u WHERE name=?", (name,))',
              rightNote: 'Treated strictly as data, never SQL code',
            },
            goodToKnow: 'Note the trailing comma in `(uid,)` — a 1-element tuple in Python requires a comma!',
            whatChanged: [{ type: 'highlight', label: 'Parameterized SQL & env config' }],
          },
        ],
        presets: [
          {
            id: 'sqlite-demo',
            label: '1. In-Memory sqlite3 + logging',
            note: 'Run real SQLite queries and Python logging right in the browser.',
            code: `import sqlite3, logging, io

buf = io.StringIO()
logging.basicConfig(stream=buf, level=logging.INFO, format="%(levelname)s: %(message)s", force=True)
log = logging.getLogger("app")

with sqlite3.connect(":memory:") as conn:
    conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)")
    conn.executemany("INSERT INTO users (name, role) VALUES (?, ?)", [("Asha", "Data"), ("Ravi", "Dev")])
    rows = conn.execute("SELECT name FROM users WHERE role = ?", ("Data",)).fetchall()
    log.info("Found %d Data users: %s", len(rows), rows)

print(buf.getvalue().strip())`,
          },
        ],
        challenge: {
          title: 'Try It: Safe SQLite Ledger Query',
          prompt: 'Write `sum_user_orders(conn, username)` that queries table `orders(username TEXT, amount REAL)` using a parameterized `?` query and returns the sum of `amount` for `username` (or `0.0` if none), rounded to 2 decimals.',
          starterCode: `import sqlite3

def sum_user_orders(conn, username):
    return 0.0

with sqlite3.connect(":memory:") as c:
    c.execute("CREATE TABLE orders (username TEXT, amount REAL)")
    c.executemany("INSERT INTO orders VALUES (?, ?)", [("asha", 120.5), ("asha", 79.5), ("ravi", 50.0)])
    print(sum_user_orders(c, "asha"))
`,
          solutionCode: `import sqlite3

def sum_user_orders(conn, username):
    row = conn.execute("SELECT COALESCE(SUM(amount), 0.0) FROM orders WHERE username = ?", (username,)).fetchone()
    return round(float(row[0]), 2)`,
          testCode: `import sqlite3
with sqlite3.connect(":memory:") as c:
    c.execute("CREATE TABLE orders (username TEXT, amount REAL)")
    c.executemany("INSERT INTO orders VALUES (?, ?)", [("asha", 120.5), ("asha", 79.5), ("ravi", 50.0)])
    assert sum_user_orders(c, "asha") == 200.0
    assert sum_user_orders(c, "nobody") == 0.0
    assert sum_user_orders(c, "' OR '1'='1") == 0.0`,
          hint: 'Use `conn.execute("SELECT COALESCE(SUM(amount), 0.0) FROM orders WHERE username = ?", (username,)).fetchone()`.',
        },
      },
    ],
  },
];
