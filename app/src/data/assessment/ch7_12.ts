import type { FinalAssessmentProblem } from '../../types/course';

export const CH7_12_PROBLEMS: FinalAssessmentProblem[] = [
  // ================= CHAPTER 7 =================
  {
    id: 'fa-c7-1',
    number: 25,
    chapter: 7,
    title: 'Command Dispatcher with match-case',
    topics: ['match-case', 'Structural Patterns'],
    difficulty: 'Hard',
    prompt:
      'Write `run_command(cmd, state)` using Python 3.10+ `match-case` on `cmd.split()`. Support: `"SET <k> <v>"` (stores `int(v)` in `state[k]`), `"ADD <k> <v>"` (adds `int(v)` to `state.get(k, 0)`), `"DEL <k>"` (removes `k` if present), and anything else raises `ValueError("Unknown command")`. Return `state`.',
    constraints: ['Use match-case with list sequence patterns', 'Raise ValueError on unknown commands'],
    starterCode: `def run_command(cmd, state):
    return state
`,
    solutionCode: `def run_command(cmd, state):
    match cmd.split():
        case ["SET", k, v]:
            state[k] = int(v)
        case ["ADD", k, v]:
            state[k] = state.get(k, 0) + int(v)
        case ["DEL", k]:
            state.pop(k, None)
        case _:
            raise ValueError("Unknown command")
    return state`,
    testCases: [
      {
        name: 'Executes SET, ADD, DEL via match-case',
        testCode: `s = {}
run_command("SET x 10", s)
run_command("ADD x 5", s)
run_command("ADD y 3", s)
run_command("DEL x", s)
assert s == {"y": 3}`,
      },
      {
        name: 'Raises ValueError on invalid command',
        testCode: `ok = False\ntry:\n    run_command("NOOP", {})\nexcept ValueError:\n    ok = True\nassert ok is True`,
      },
    ],
    hint: 'Match on `cmd.split()` with `case ["SET", k, v]:`.',
  },
  {
    id: 'fa-c7-2',
    number: 26,
    chapter: 7,
    title: 'Progressive Tax Bracket Calculator',
    topics: ['Conditionals', 'Math', 'Control Flow'],
    difficulty: 'Hard',
    prompt:
      'Write `compute_tax(income)` with marginal brackets: 0% on first 300,000; 10% on 300,001–700,000; 20% on 700,001–1,200,000; 30% above 1,200,000. Raise `ValueError` if `income < 0`. Return tax rounded to 2 decimals.',
    constraints: ['Marginal (progressive) brackets, not flat rate', 'Raise ValueError for negative income'],
    starterCode: `def compute_tax(income):
    return 0.0
`,
    solutionCode: `def compute_tax(income):
    if income < 0:
        raise ValueError("income cannot be negative")
    brackets = [(300_000, 0.0), (400_000, 0.10), (500_000, 0.20), (float("inf"), 0.30)]
    rem = income
    tax = 0.0
    for cap, rate in brackets:
        if rem <= 0:
            break
        chunk = min(rem, cap)
        tax += chunk * rate
        rem -= chunk
    return round(tax, 2)`,
    testCases: [
      {
        name: 'Computes progressive tax accurately',
        testCode: `assert compute_tax(250_000) == 0.0
assert compute_tax(500_000) == 20_000.0
assert compute_tax(1_500_000) == 230_000.0`,
      },
    ],
    hint: 'Slice off `min(rem, cap)` for each bracket width (300k, 400k, 500k, inf).',
  },
  {
    id: 'fa-c7-3',
    number: 27,
    chapter: 7,
    title: 'Truthy-Safe Fallback Coalescer',
    topics: ['Truthy/Falsy', 'None', 'Control Flow'],
    difficulty: 'Hard',
    prompt:
      'Write `first_valid(values, allow_zero=True)` that returns the first item in `values` that is NOT `None` and NOT `""` (and if `allow_zero=False`, also skip `0` and `0.0`). Return `None` if no valid item exists.',
    constraints: ['Preserve 0 and False when allow_zero=True', 'Skip None and "" always'],
    starterCode: `def first_valid(values, allow_zero=True):
    return None
`,
    solutionCode: `def first_valid(values, allow_zero=True):
    for v in values:
        if v is None or v == "":
            continue
        if not allow_zero and (v == 0 and not isinstance(v, bool)):
            continue
        return v
    return None`,
    testCases: [
      {
        name: 'Distinguishes None/"" from 0',
        testCode: `assert first_valid([None, "", 0, 42]) == 0
assert first_valid([None, "", 0, 42], allow_zero=False) == 42
assert first_valid([None, ""]) is None`,
      },
    ],
    hint: 'Check `v is None or v == ""` explicitly instead of `if not v:`.',
  },
  {
    id: 'fa-c7-4',
    number: 28,
    chapter: 7,
    title: 'HTTP Status & Retry Policy Router',
    topics: ['match-case', 'Guards', 'Control Flow'],
    difficulty: 'Hard',
    prompt:
      'Write `classify_http(status, method="GET")` using `match-case` with guards: `200..299` → `"SUCCESS"`, `429` or `500..599` when `method in ("GET", "HEAD")` → `"RETRY"`, `429` or `500..599` for other methods → `"FAIL_SERVER"`, `400..499` → `"FAIL_CLIENT"`, else `"UNKNOWN"`.',
    constraints: ['Idempotent GET/HEAD 5xx/429 should return RETRY', 'POST 5xx should return FAIL_SERVER'],
    starterCode: `def classify_http(status, method="GET"):
    return "UNKNOWN"
`,
    solutionCode: `def classify_http(status, method="GET"):
    m = method.upper()
    match status:
        case s if 200 <= s < 300:
            return "SUCCESS"
        case s if (s == 429 or 500 <= s < 600) and m in ("GET", "HEAD"):
            return "RETRY"
        case s if s == 429 or 500 <= s < 600:
            return "FAIL_SERVER"
        case s if 400 <= s < 500:
            return "FAIL_CLIENT"
        case _:
            return "UNKNOWN"`,
    testCases: [
      {
        name: 'Routes status + method combinations',
        testCode: `assert classify_http(201) == "SUCCESS"
assert classify_http(503, "GET") == "RETRY"
assert classify_http(503, "POST") == "FAIL_SERVER"
assert classify_http(404, "GET") == "FAIL_CLIENT"`,
      },
    ],
    hint: 'Use `case s if ...:` guards inside `match status:`.',
  },

  // ================= CHAPTER 8 =================
  {
    id: 'fa-c8-1',
    number: 29,
    chapter: 8,
    title: 'Matrix Spiral Traversal',
    topics: ['Loops', 'Matrices', 'Indices'],
    difficulty: 'Hard',
    prompt:
      'Write `spiral_order(matrix)` that returns all elements of an `m x n` 2D list in clockwise spiral order. Handle empty matrices `[]` and rectangular matrices (e.g. 3x4 or 1x5).',
    constraints: ['Handle empty, 1-row, 1-col, and rectangular matrices', 'Do not mutate input'],
    starterCode: `def spiral_order(matrix):
    return []
`,
    solutionCode: `def spiral_order(matrix):
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    out = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out`,
    testCases: [
      {
        name: 'Traverses 3x3 and 2x4 matrices spirally',
        testCode: `assert spiral_order([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [1, 2, 3, 6, 9, 8, 7, 4, 5]
assert spiral_order([[1, 2, 3, 4], [5, 6, 7, 8]]) == [1, 2, 3, 4, 8, 7, 6, 5]
assert spiral_order([]) == []`,
      },
    ],
    hint: 'Maintain 4 boundaries `top`, `bottom`, `left`, `right` and shrink them after each edge.',
  },
  {
    id: 'fa-c8-2',
    number: 30,
    chapter: 8,
    title: 'Sliding Window Maximum Sum',
    topics: ['Loops', 'Sliding Window', 'O(n)'],
    difficulty: 'Hard',
    prompt:
      'Write `max_window_sum(nums, k)` that finds the maximum sum of any contiguous subarray of length `k` in O(n) time. Raise `ValueError` if `k <= 0` or `k > len(nums)`.',
    constraints: ['Must run in O(n) time (no nested O(n*k) slicing)', 'Raise ValueError for invalid k'],
    starterCode: `def max_window_sum(nums, k):
    return 0
`,
    solutionCode: `def max_window_sum(nums, k):
    if k <= 0 or k > len(nums):
        raise ValueError("Invalid window size k")
    cur = sum(nums[:k])
    best = cur
    for i in range(k, len(nums)):
        cur += nums[i] - nums[i - k]
        if cur > best:
            best = cur
    return best`,
    testCases: [
      {
        name: 'Finds max subarray sum in O(n)',
        testCode: `assert max_window_sum([2, 1, 5, 1, 3, 2], 3) == 9
assert max_window_sum([-1, -2, -3], 2) == -3`,
      },
    ],
    hint: 'Compute initial `sum(nums[:k])`, then slide by adding `nums[i]` and subtracting `nums[i - k]`.',
  },
  {
    id: 'fa-c8-3',
    number: 31,
    chapter: 8,
    title: 'Custom Countdown & Step Iterator Class',
    topics: ['Iterator Protocol', '__iter__', '__next__', 'StopIteration'],
    difficulty: 'Hard',
    prompt:
      'Implement an iterator class `StepRange(start, stop, step=1)` supporting `__iter__` and `__next__` (raising `StopIteration` when done). Support both positive and negative `step`! Raise `ValueError` if `step == 0`.',
    constraints: ['Implement __iter__ and __next__', 'Support negative step countdown', 'Raise ValueError if step == 0'],
    starterCode: `class StepRange:
    def __init__(self, start, stop, step=1):
        pass
`,
    solutionCode: `class StepRange:
    def __init__(self, start, stop, step=1):
        if step == 0:
            raise ValueError("step cannot be 0")
        self.cur = start
        self.stop = stop
        self.step = step

    def __iter__(self):
        return self

    def __next__(self):
        if (self.step > 0 and self.cur >= self.stop) or (self.step < 0 and self.cur <= self.stop):
            raise StopIteration
        val = self.cur
        self.cur += self.step
        return val`,
    testCases: [
      {
        name: 'Iterates forward and backward',
        testCode: `assert list(StepRange(0, 10, 3)) == [0, 3, 6, 9]
assert list(StepRange(5, 0, -2)) == [5, 3, 1]`,
      },
    ],
    hint: 'Check `(self.step > 0 and self.cur >= self.stop) or (self.step < 0 and self.cur <= self.stop)`.',
  },
  {
    id: 'fa-c8-4',
    number: 32,
    chapter: 8,
    title: 'Aligned Table Diff with zip() & enumerate()',
    topics: ['zip', 'enumerate', 'Loops'],
    difficulty: 'Hard',
    prompt:
      'Write `diff_rows(expected, actual)` using `enumerate` and `zip` that compares two equal-length lists and returns a list of `(row_number_1_based, exp_val, act_val)` ONLY for rows where `exp_val != act_val`. Raise `ValueError` if lengths differ.',
    constraints: ['1-based row numbers', 'Raise ValueError if len(expected) != len(actual)'],
    starterCode: `def diff_rows(expected, actual):
    return []
`,
    solutionCode: `def diff_rows(expected, actual):
    if len(expected) != len(actual):
        raise ValueError("Lists must have equal length")
    return [(i, e, a) for i, (e, a) in enumerate(zip(expected, actual), start=1) if e != a]`,
    testCases: [
      {
        name: 'Reports 1-based mismatched rows',
        testCode: `assert diff_rows([10, 20, 30], [10, 99, 30]) == [(2, 20, 99)]`,
      },
    ],
    hint: 'Use `enumerate(zip(expected, actual), start=1)`.',
  },

  // ================= CHAPTER 9 =================
  {
    id: 'fa-c9-1',
    number: 33,
    chapter: 9,
    title: 'Transaction Log Normalizer & Top Customers',
    topics: ['Strings', 'Dicts', 'Sets', 'Sorting', 'Comprehensions'],
    difficulty: 'Hard',
    prompt:
      'Write `top_customers(records, k)` that processes raw CSV-like strings `"tx_id,customer_name,amount"`. Deduplicate by `tx_id` (keep the FIRST occurrence of each `tx_id`), normalize `customer_name` by stripping whitespace and Title-casing it, ignore invalid rows where `amount` cannot be converted to `float` or is `<= 0`, sum total spend per customer, and return the top `k` `(customer_name, round(total, 2))` tuples sorted by highest spend descending, then alphabetically by name.',
    constraints: [
      'Deduplicate by tx_id (first seen wins)',
      'Strip whitespace & Title-case customer names',
      'Skip malformed or non-positive amounts safely',
      'Tie-break equal totals alphabetically (A -> Z)',
    ],
    starterCode: `def top_customers(records, k=2):
    return []
`,
    solutionCode: `def top_customers(records, k=2):
    seen_tx = set()
    totals = {}
    for row in records:
        parts = [p.strip() for p in row.split(",")]
        if len(parts) != 3:
            continue
        tx_id, raw_name, raw_amt = parts
        if tx_id in seen_tx:
            continue
        try:
            amt = float(raw_amt)
        except ValueError:
            continue
        if amt <= 0:
            continue
        seen_tx.add(tx_id)
        name = " ".join(raw_name.split()).title()
        totals[name] = totals.get(name, 0.0) + amt
    ranked = sorted(totals.items(), key=lambda kv: (-round(kv[1], 2), kv[0]))
    return [(name, round(val, 2)) for name, val in ranked[:k]]`,
    testCases: [
      {
        name: 'Deduplicates tx_id & ignores bad/negative amounts',
        testCode: `res = top_customers([
    "t1,  asha rao , 250.50",
    "t1,  asha rao , 999.00",
    "t2, ravi kumar, 400",
    "t3, asha rao, 149.50",
    "t4, bad, xyz",
    "t5, neg, -10",
], 2)
assert res == [("Asha Rao", 400.0), ("Ravi Kumar", 400.0)], f"Got {res}"`,
      },
      {
        name: 'Sorts by spend descending then name ascending',
        testCode: `res = top_customers(["a, zoe, 100", "b, amy, 100", "c, bob, 200"], 3)
assert res == [("Bob", 200.0), ("Amy", 100.0), ("Zoe", 100.0)]`,
      },
    ],
    hint: 'Track `seen_tx = set()`, parse `float(raw_amt)` inside `try/except ValueError`, and sort with `key=lambda kv: (-round(kv[1], 2), kv[0])`.',
  },
  {
    id: 'fa-c9-2',
    number: 34,
    chapter: 9,
    title: 'Sliding-Window Rate Limiter (deque)',
    topics: ['collections.deque', 'Algorithms', 'State'],
    difficulty: 'Expert',
    prompt:
      'Implement a `RateLimiter(max_requests, window_seconds)` class with `allow(user_id, timestamp)` returning `True` if the user has made fewer than `max_requests` allowed requests in the sliding window `(timestamp - window_seconds, timestamp]`, and `False` otherwise. Use `collections.deque` per user.',
    constraints: [
      'A request at t=10 with window=5 expires at t=15 (15 - 5 == 10 is expired)',
      'Rejected requests must NOT count toward quota',
    ],
    starterCode: `from collections import defaultdict, deque

class RateLimiter:
    def __init__(self, max_requests, window_seconds):
        pass

    def allow(self, user_id, timestamp):
        return False
`,
    solutionCode: `from collections import defaultdict, deque

class RateLimiter:
    def __init__(self, max_requests, window_seconds):
        self.max_requests = max_requests
        self.window = window_seconds
        self.history = defaultdict(deque)

    def allow(self, user_id, timestamp):
        q = self.history[user_id]
        cutoff = timestamp - self.window
        while q and q[0] <= cutoff:
            q.popleft()
        if len(q) < self.max_requests:
            q.append(timestamp)
            return True
        return False`,
    testCases: [
      {
        name: 'Enforces max_requests & evicts expired timestamps',
        testCode: `rl = RateLimiter(2, 10)
assert rl.allow("u1", 0) is True
assert rl.allow("u1", 5) is True
assert rl.allow("u1", 8) is False
assert rl.allow("u1", 10) is True
assert rl.allow("u2", 8) is True`,
      },
    ],
    hint: 'Pop from left while `q and q[0] <= timestamp - self.window`.',
  },
  {
    id: 'fa-c9-3',
    number: 35,
    chapter: 9,
    title: 'Deep Merge Dictionaries',
    topics: ['Dicts', 'Recursion', 'Immutability'],
    difficulty: 'Hard',
    prompt:
      'Write `deep_merge(base, override)` that returns a NEW dictionary merging `override` onto `base`. If a key exists in both and BOTH values are `dict`, recursively deep-merge them; otherwise `override` wins. Do NOT mutate `base` or `override`.',
    constraints: ['Must not mutate base or override', 'Nested dicts merge recursively'],
    starterCode: `import copy

def deep_merge(base, override):
    return {}
`,
    solutionCode: `import copy

def deep_merge(base, override):
    out = copy.deepcopy(base)
    for k, v in override.items():
        if k in out and isinstance(out[k], dict) and isinstance(v, dict):
            out[k] = deep_merge(out[k], v)
        else:
            out[k] = copy.deepcopy(v)
    return out`,
    testCases: [
      {
        name: 'Merges nested dicts without mutating inputs',
        testCode: `a = {"db": {"host": "localhost", "port": 5432}, "tags": ["v1"]}
b = {"db": {"port": 5433, "ssl": True}}
c = deep_merge(a, b)
assert c == {"db": {"host": "localhost", "port": 5433, "ssl": True}, "tags": ["v1"]}
assert a["db"]["port"] == 5432`,
      },
    ],
    hint: 'Use `copy.deepcopy(base)` and recurse when both `out[k]` and `v` are `dict`.',
  },
  {
    id: 'fa-c9-4',
    number: 36,
    chapter: 9,
    title: 'Set Access Control Diff',
    topics: ['Sets', 'Dicts'],
    difficulty: 'Hard',
    prompt:
      'Write `audit_access(current_roles, target_roles)` where both are dicts `{user: set_of_roles}`. Return a dict `{user: {"grant": sorted_list, "revoke": sorted_list}}` ONLY for users whose roles differ between current and target.',
    constraints: ['Use set difference (-)', 'Omit users with no changes', 'Sort grant and revoke lists'],
    starterCode: `def audit_access(current_roles, target_roles):
    return {}
`,
    solutionCode: `def audit_access(current_roles, target_roles):
    out = {}
    for user in sorted(current_roles.keys() | target_roles.keys()):
        cur = set(current_roles.get(user, ()))
        tgt = set(target_roles.get(user, ()))
        grant = sorted(tgt - cur)
        revoke = sorted(cur - tgt)
        if grant or revoke:
            out[user] = {"grant": grant, "revoke": revoke}
    return out`,
    testCases: [
      {
        name: 'Computes per-user grant and revoke diffs',
        testCode: `cur = {"asha": {"read", "write"}, "ravi": {"read"}}
tgt = {"asha": {"read", "admin"}, "ravi": {"read"}, "zoe": {"read"}}
assert audit_access(cur, tgt) == {
    "asha": {"grant": ["admin"], "revoke": ["write"]},
    "zoe": {"grant": ["read"], "revoke": []},
}`,
      },
    ],
    hint: '`grant = sorted(tgt - cur)` and `revoke = sorted(cur - tgt)`.',
  },

  // ================= CHAPTER 10 =================
  {
    id: 'fa-c10-1',
    number: 37,
    chapter: 10,
    title: 'Configurable Pipeline Builder (*args, **kwargs)',
    topics: ['*args', '**kwargs', 'Functions'],
    difficulty: 'Hard',
    prompt:
      'Write `build_query(table, *columns, **filters)` that builds a parameterized SQL-like string: if `columns` is empty, select `*`, else `", ".join(columns)`. If `filters` is non-empty, append `" WHERE "` with `sorted(filters.items())` joined by `" AND "` as `f"{k}={repr(v)}"`.',
    constraints: ['Handle empty *columns as *', 'Sort **filters keys alphabetically'],
    starterCode: `def build_query(table, *columns, **filters):
    return ""
`,
    solutionCode: `def build_query(table, *columns, **filters):
    cols = ", ".join(columns) if columns else "*"
    sql = f"SELECT {cols} FROM {table}"
    if filters:
        conds = " AND ".join(f"{k}={repr(v)}" for k, v in sorted(filters.items()))
        sql += f" WHERE {conds}"
    return sql`,
    testCases: [
      {
        name: 'Builds SELECT with optional columns and sorted WHERE',
        testCode: `assert build_query("users") == "SELECT * FROM users"
assert build_query("orders", "id", "total", status="paid", year=2026) == "SELECT id, total FROM orders WHERE status='paid' AND year=2026"`,
      },
    ],
    hint: 'Use `sorted(filters.items())` and `repr(v)`.',
  },
  {
    id: 'fa-c10-2',
    number: 38,
    chapter: 10,
    title: 'Safe Batch Accumulator (No Mutable Default)',
    topics: ['Default Parameters', 'Functions'],
    difficulty: 'Hard',
    prompt:
      'Write `add_batch(items, target=None, deduplicate=False)` that creates a fresh list if `target is None`, appends items from `items` (skipping duplicates already in `target` if `deduplicate=True`), and returns `target`.',
    constraints: ['Multiple calls without target must NOT share state', 'Preserve insertion order'],
    starterCode: `def add_batch(items, target=None, deduplicate=False):
    return []
`,
    solutionCode: `def add_batch(items, target=None, deduplicate=False):
    if target is None:
        target = []
    for x in items:
        if not deduplicate or x not in target:
            target.append(x)
    return target`,
    testCases: [
      {
        name: 'Isolates default calls and deduplicates when requested',
        testCode: `a = add_batch([1, 2, 1], deduplicate=True)
b = add_batch([3, 4])
assert a == [1, 2] and b == [3, 4]`,
      },
    ],
    hint: 'Always initialize `if target is None: target = []`.',
  },
  {
    id: 'fa-c10-3',
    number: 39,
    chapter: 10,
    title: 'Function Call Counter & Stats Wrapper',
    topics: ['Functions', 'First-Class', '*args/**kwargs'],
    difficulty: 'Hard',
    prompt:
      'Write `track_calls(fn)` that returns a wrapper function `wrapped(*args, **kwargs)` with an attribute `wrapped.calls` (initially 0) and `wrapped.last_args` (initially `None`). Each call increments `.calls`, records `(args, kwargs)` in `.last_args`, and returns `fn(*args, **kwargs)`.',
    constraints: ['Store .calls and .last_args on the returned function object', 'Forward all args and kwargs'],
    starterCode: `def track_calls(fn):
    def wrapped(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapped
`,
    solutionCode: `def track_calls(fn):
    def wrapped(*args, **kwargs):
        wrapped.calls += 1
        wrapped.last_args = (args, kwargs)
        return fn(*args, **kwargs)
    wrapped.calls = 0
    wrapped.last_args = None
    return wrapped`,
    testCases: [
      {
        name: 'Tracks call count and last arguments',
        testCode: `def mul(a, b=2): return a * b
m = track_calls(mul)
assert m(5) == 10
assert m(3, b=4) == 12
assert m.calls == 2 and m.last_args == ((3,), {"b": 4})`,
      },
    ],
    hint: 'Attach `wrapped.calls = 0` and `wrapped.last_args = None` before returning `wrapped`.',
  },
  {
    id: 'fa-c10-4',
    number: 40,
    chapter: 10,
    title: 'Keyword-Only Validator & Summary',
    topics: ['Keyword-Only Args', 'Functions'],
    difficulty: 'Hard',
    prompt:
      'Write `format_invoice(customer, /, items, *, currency="USD", discount=0.0)` using positional-only (`/`) for `customer` and keyword-only (`*`) for `currency` and `discount`. Compute `sum(items) * (1 - discount)` rounded to 2 decimals and return `f"{customer}: {currency} {total:.2f}"`. Raise `ValueError` if `not (0 <= discount <= 1)`.',
    constraints: ['Enforce positional-only customer and keyword-only currency/discount', 'Validate 0 <= discount <= 1'],
    starterCode: `def format_invoice(customer, /, items, *, currency="USD", discount=0.0):
    return ""
`,
    solutionCode: `def format_invoice(customer, /, items, *, currency="USD", discount=0.0):
    if not (0 <= discount <= 1):
        raise ValueError("discount must be between 0 and 1")
    total = round(sum(items) * (1 - discount), 2)
    return f"{customer}: {currency} {total:.2f}"`,
    testCases: [
      {
        name: 'Formats invoice and enforces / and * parameter rules',
        testCode: `assert format_invoice("Acme", [100, 50], currency="INR", discount=0.1) == "Acme: INR 135.00"
ok = False
try:
    format_invoice(customer="Acme", items=[10])
except TypeError:
    ok = True
assert ok is True`,
      },
    ],
    hint: 'Use `def format_invoice(customer, /, items, *, currency="USD", discount=0.0):`.',
  },

  // ================= CHAPTER 11 =================
  {
    id: 'fa-c11-1',
    number: 41,
    chapter: 11,
    title: 'Nested JSON Flattener (Recursion + Dicts)',
    topics: ['Recursion', 'Dicts', 'Lists', 'isinstance'],
    difficulty: 'Hard',
    prompt:
      'Write `flatten_dict(obj, parent_key="", sep=".")` that recursively flattens nested dictionaries (and lists by index `"0"`, `"1"`, ...) into a single-level dictionary of `dot.separated.keys -> scalar_value`. Empty dicts `{}` or empty lists `[]` should not emit keys.',
    constraints: ['Handle arbitrary nesting depth of dicts and lists', 'Preserve scalar types'],
    starterCode: `def flatten_dict(obj, parent_key="", sep="."):
    return {}
`,
    solutionCode: `def flatten_dict(obj, parent_key="", sep="."):
    out = {}
    if isinstance(obj, dict):
        for k, v in obj.items():
            new_key = f"{parent_key}{sep}{k}" if parent_key else str(k)
            out.update(flatten_dict(v, new_key, sep))
    elif isinstance(obj, list):
        for idx, v in enumerate(obj):
            new_key = f"{parent_key}{sep}{idx}" if parent_key else str(idx)
            out.update(flatten_dict(v, new_key, sep))
    else:
        if parent_key:
            out[parent_key] = obj
    return out`,
    testCases: [
      {
        name: 'Flattens nested dicts and lists',
        testCode: `d = {"user": {"name": "Asha", "roles": ["admin", "dev"]}, "active": True}
assert flatten_dict(d) == {"user.name": "Asha", "user.roles.0": "admin", "user.roles.1": "dev", "active": True}`,
      },
      {
        name: 'Skips empty containers',
        testCode: `assert flatten_dict({"a": {}, "b": [], "c": 5}) == {"c": 5}`,
      },
    ],
    hint: 'Check `isinstance(obj, dict)` and `isinstance(obj, list)` and merge via `out.update(...)`.',
  },
  {
    id: 'fa-c11-2',
    number: 42,
    chapter: 11,
    title: 'Function Composition Pipeline',
    topics: ['Higher-Order Functions', 'reduce', 'Lambdas'],
    difficulty: 'Hard',
    prompt:
      'Write `compose(*funcs)` that takes any number of 1-argument functions and returns a new function applying them LEFT-TO-RIGHT (i.e. `compose(f, g, h)(x)` computes `h(g(f(x)))`). If no functions are passed, return the identity `x`.',
    constraints: ['Left-to-right pipeline order', 'Handle 0 functions gracefully'],
    starterCode: `def compose(*funcs):
    def pipeline(x):
        return x
    return pipeline
`,
    solutionCode: `def compose(*funcs):
    def pipeline(x):
        val = x
        for fn in funcs:
            val = fn(val)
        return val
    return pipeline`,
    testCases: [
      {
        name: 'Composes functions left-to-right',
        testCode: `pipe = compose(str.strip, str.lower, lambda s: s.replace(" ", "-"))
assert pipe("  Hello Python  ") == "hello-python"
assert compose()(42) == 42`,
      },
    ],
    hint: 'Iterate `for fn in funcs: val = fn(val)`.',
  },
  {
    id: 'fa-c11-3',
    number: 43,
    chapter: 11,
    title: 'Memoized Recursive Staircase Paths',
    topics: ['Recursion', 'lru_cache', 'Dynamic Programming'],
    difficulty: 'Hard',
    prompt:
      'A person can climb `1`, `2`, or `3` steps at a time. Write `count_ways(n)` using recursion + `@functools.lru_cache(None)` to return the number of distinct ways to reach step `n` (`n = 0` → `1`, `n < 0` → `0`). Must handle `n = 50` instantaneously.',
    constraints: ['Must handle n = 50 without timeout', 'Return 1 for n == 0'],
    starterCode: `from functools import lru_cache

def count_ways(n):
    return 0
`,
    solutionCode: `from functools import lru_cache

@lru_cache(None)
def count_ways(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return count_ways(n - 1) + count_ways(n - 2) + count_ways(n - 3)`,
    testCases: [
      {
        name: 'Computes small and large n quickly',
        testCode: `assert count_ways(4) == 7
assert count_ways(50) == 10562230626642`,
      },
    ],
    hint: 'Decorate `count_ways` with `@lru_cache(None)` and sum `n-1`, `n-2`, `n-3`.',
  },
  {
    id: 'fa-c11-4',
    number: 44,
    chapter: 11,
    title: 'Multi-Key Sort with Custom Key Function',
    topics: ['sorted', 'lambda', 'Tuples'],
    difficulty: 'Hard',
    prompt:
      'Write `rank_candidates(candidates)` where each item is `{"name": str, "score": int, "years": int}`. Sort by: highest `score` first, then highest `years` first, then `name` alphabetically (A → Z). Return the list of sorted `name` strings.',
    constraints: ['Multi-criteria sort using a single tuple key', 'Do not mutate input list'],
    starterCode: `def rank_candidates(candidates):
    return []
`,
    solutionCode: `def rank_candidates(candidates):
    ordered = sorted(candidates, key=lambda c: (-c["score"], -c["years"], c["name"]))
    return [c["name"] for c in ordered]`,
    testCases: [
      {
        name: 'Ranks by score desc, years desc, name asc',
        testCode: `data = [
    {"name": "Zoe", "score": 90, "years": 2},
    {"name": "Amy", "score": 90, "years": 2},
    {"name": "Bob", "score": 90, "years": 5},
    {"name": "Raj", "score": 95, "years": 1},
]
assert rank_candidates(data) == ["Raj", "Bob", "Amy", "Zoe"]`,
      },
    ],
    hint: 'Use `key=lambda c: (-c["score"], -c["years"], c["name"])`.',
  },

  // ================= CHAPTER 12 =================
  {
    id: 'fa-c12-1',
    number: 45,
    chapter: 12,
    title: 'Closure-Based Bank Vault (nonlocal)',
    topics: ['Closures', 'nonlocal', 'LEGB'],
    difficulty: 'Hard',
    prompt:
      'Write `create_vault(initial_balance)` returning `(deposit, withdraw, balance)` functions sharing enclosed state via `nonlocal`. `deposit(amt)` and `withdraw(amt)` raise `ValueError` for `amt <= 0`, and `withdraw` raises `ValueError` if `amt > bal`.',
    constraints: ['Use nonlocal (no classes or globals)', 'Two vaults must remain completely independent'],
    starterCode: `def create_vault(initial_balance=0):
    pass
`,
    solutionCode: `def create_vault(initial_balance=0):
    bal = initial_balance
    def deposit(amt):
        nonlocal bal
        if amt <= 0:
            raise ValueError("amount must be positive")
        bal += amt
        return bal
    def withdraw(amt):
        nonlocal bal
        if amt <= 0 or amt > bal:
            raise ValueError("invalid withdrawal")
        bal -= amt
        return bal
    def balance():
        return bal
    return deposit, withdraw, balance`,
    testCases: [
      {
        name: 'Manages isolated enclosed state via nonlocal',
        testCode: `dep, wd, bal = create_vault(100)
assert dep(50) == 150
assert wd(40) == 110
assert bal() == 110
_, _, bal2 = create_vault(0)
assert bal2() == 0`,
      },
    ],
    hint: 'Declare `nonlocal bal` inside `deposit` and `withdraw`.',
  },
  {
    id: 'fa-c12-2',
    number: 46,
    chapter: 12,
    title: 'Late-Binding Loop Closure Fixer',
    topics: ['Closures', 'Enclosing Scope', 'Gotcha'],
    difficulty: 'Hard',
    prompt:
      'A classic Python scope trap: `[lambda x: x + i for i in range(4)]` makes every function add `3` because `i` is looked up in the enclosing scope when called! Write `make_adders(n)` that returns `n` functions where `adders[k](10)` returns `10 + k` for `k = 0..n-1`.',
    constraints: ['adders[0](10) == 10, adders[2](10) == 12', 'Avoid late-binding bug'],
    starterCode: `def make_adders(n):
    return [lambda x: x + i for i in range(n)]  # BUGGY! Fix this.
`,
    solutionCode: `def make_adders(n):
    return [lambda x, offset=i: x + offset for i in range(n)]`,
    testCases: [
      {
        name: 'Captures each loop value independently',
        testCode: `adders = make_adders(4)
assert [fn(10) for fn in adders] == [10, 11, 12, 13]`,
      },
    ],
    hint: 'Bind `offset=i` as a default argument in the lambda, or use a helper factory function.',
  },
  {
    id: 'fa-c12-3',
    number: 47,
    chapter: 12,
    title: 'AST Variable Scope & Shadowing Analyzer',
    topics: ['ast', 'Built-in Shadowing', 'Namespaces'],
    difficulty: 'Hard',
    prompt:
      'Write `find_shadowed_builtins(code_str)` using Python’s `ast` module to find any variable names assigned (`ast.Name` with `ast.Store`) in `code_str` that match a Python built-in name in `dir(__builtins__)` (e.g. `list = [1]`, `id = 5`). Return a sorted list of shadowed names.',
    constraints: ['Use ast.parse() and ast.walk()', 'Return sorted unique shadowed names'],
    starterCode: `import ast, builtins

def find_shadowed_builtins(code_str):
    return []
`,
    solutionCode: `import ast, builtins

def find_shadowed_builtins(code_str):
    builtin_names = set(dir(builtins))
    tree = ast.parse(code_str)
    shadowed = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Store):
            if node.id in builtin_names:
                shadowed.add(node.id)
    return sorted(shadowed)`,
    testCases: [
      {
        name: 'Detects assignments shadowing built-ins',
        testCode: `src = "list = [1, 2]\\nx = len(list)\\nid = 99"
assert find_shadowed_builtins(src) == ["id", "list"]`,
      },
    ],
    hint: 'Check `isinstance(node, ast.Name) and isinstance(node.ctx, ast.Store)` against `set(dir(builtins))`.',
  },
  {
    id: 'fa-c12-4',
    number: 48,
    chapter: 12,
    title: 'Namespace Sandbox Evaluator',
    topics: ['Namespaces', 'exec', 'eval', 'Scope'],
    difficulty: 'Hard',
    prompt:
      'Write `eval_with_env(expr, local_vars, global_vars)` that evaluates a Python expression string `expr` using `eval(expr, safe_globals, local_vars)` where `safe_globals` disables `__builtins__` (`{"__builtins__": {}}`) merged with `global_vars`. Return the evaluated value.',
    constraints: ['Disable __builtins__ so len/open/import are blocked unless passed', 'Local vars override globals'],
    starterCode: `def eval_with_env(expr, local_vars, global_vars):
    return None
`,
    solutionCode: `def eval_with_env(expr, local_vars, global_vars):
    g = {"__builtins__": {}, **global_vars}
    return eval(expr, g, local_vars)`,
    testCases: [
      {
        name: 'Evaluates expression with LEGB priority and restricted builtins',
        testCode: `assert eval_with_env("x * factor + bonus", {"x": 5}, {"x": 100, "factor": 2, "bonus": 3}) == 13
blocked = False
try:
    eval_with_env("len([1, 2])", {}, {})
except NameError:
    blocked = True
assert blocked is True`,
      },
    ],
    hint: 'Pass `{"__builtins__": {}, **global_vars}` as the globals dict to `eval()`.',
  },
];
