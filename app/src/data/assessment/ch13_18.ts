import type { FinalAssessmentProblem } from '../../types/course';

export const CH13_18_PROBLEMS: FinalAssessmentProblem[] = [
  // ================= CHAPTER 13 =================
  {
    id: 'fa-c13-1',
    number: 49,
    chapter: 13,
    title: 'Circular Import Cycle Detector',
    topics: ['Modules', 'Graphs', 'DFS', 'Circular Imports'],
    difficulty: 'Expert',
    prompt:
      'Write `has_circular_import(deps)` where `deps` is a dict mapping each module name to a list of modules it imports (e.g. `{"a": ["b"], "b": ["a"]}`). Return `True` if any circular import cycle exists, else `False`.',
    constraints: ['Detect 2-node and multi-node cycles (a -> b -> c -> a)', 'Handle disconnected components'],
    starterCode: `def has_circular_import(deps):
    return False
`,
    solutionCode: `def has_circular_import(deps):
    state = {}  # 0=unvisited, 1=visiting, 2=done
    def dfs(node):
        st = state.get(node, 0)
        if st == 1:
            return True
        if st == 2:
            return False
        state[node] = 1
        for nxt in deps.get(node, ()):
            if dfs(nxt):
                return True
        state[node] = 2
        return False
    return any(dfs(m) for m in deps)`,
    testCases: [
      {
        name: 'Detects direct and indirect import cycles',
        testCode: `assert has_circular_import({"a": ["b"], "b": ["c"], "c": ["a"]}) is True
assert has_circular_import({"main": ["utils", "models"], "utils": ["models"], "models": []}) is False`,
      },
    ],
    hint: 'Use 3-color DFS (`visiting=1`, `done=2`). Seeing a `visiting` node means a cycle.',
  },
  {
    id: 'fa-c13-2',
    number: 50,
    chapter: 13,
    title: 'Relative Import Path Resolver',
    topics: ['Packages', 'Relative Imports', 'Strings'],
    difficulty: 'Hard',
    prompt:
      'Write `resolve_relative_import(current_pkg, import_stmt)` where `current_pkg` is e.g. `"app.services.billing"` and `import_stmt` is `"..models.user"` or `".helpers"`. Resolve leading dots (`1` dot = current package, `2` dots = parent, etc.) and return the absolute dotted module path. Raise `ValueError` if dots climb above top-level.',
    constraints: ['1 dot stays in current_pkg, 2 dots goes up 1 level', 'Raise ValueError if escaping top-level'],
    starterCode: `def resolve_relative_import(current_pkg, import_stmt):
    return ""
`,
    solutionCode: `def resolve_relative_import(current_pkg, import_stmt):
    dots = len(import_stmt) - len(import_stmt.lstrip("."))
    if dots == 0:
        return import_stmt
    parts = current_pkg.split(".")
    up = dots - 1
    if up > len(parts):
        raise ValueError("Relative import beyond top-level package")
    base = parts[:len(parts) - up]
    tail = import_stmt[dots:]
    return ".".join(base + ([tail] if tail else []))`,
    testCases: [
      {
        name: 'Resolves single and multi-dot relative imports',
        testCode: `assert resolve_relative_import("app.services.billing", ".helpers") == "app.services.billing.helpers"
assert resolve_relative_import("app.services.billing", "..models.user") == "app.services.models.user"
assert resolve_relative_import("app.services", "...core") == "core"`,
      },
    ],
    hint: 'Count leading dots; going up `dots - 1` levels trims that many segments from `current_pkg.split(".")`.',
  },
  {
    id: 'fa-c13-3',
    number: 51,
    chapter: 13,
    title: 'Public Module API Extractor (__all__)',
    topics: ['Modules', 'AST', 'dir()'],
    difficulty: 'Hard',
    prompt:
      'Write `public_symbols(ns)` that mimics Python’s `from mod import *` rule: if `"__all__"` is in `ns`, return `sorted(ns["__all__"])`; otherwise return a sorted list of keys in `ns` that do NOT start with `"_"`.',
    constraints: ['Honor __all__ if present', 'Exclude _private names when __all__ is absent'],
    starterCode: `def public_symbols(ns):
    return []
`,
    solutionCode: `def public_symbols(ns):
    if "__all__" in ns:
        return sorted(ns["__all__"])
    return sorted(k for k in ns if not k.startswith("_"))`,
    testCases: [
      {
        name: 'Respects __all__ or filters _private names',
        testCode: `assert public_symbols({"_secret": 1, "run": 2, "User": 3}) == ["User", "run"]
assert public_symbols({"__all__": ["run"], "run": 2, "User": 3}) == ["run"]`,
      },
    ],
    hint: 'Check `if "__all__" in ns:` first.',
  },
  {
    id: 'fa-c13-4',
    number: 52,
    chapter: 13,
    title: 'Module Search Path Simulator',
    topics: ['sys.path', 'Modules'],
    difficulty: 'Hard',
    prompt:
      'Write `locate_module(mod_name, search_paths, fs_files)` where `fs_files` is a `set` of file paths like `"/app/utils.py"` or `"/lib/pkg/__init__.py"`. Search `search_paths` in order for `<path>/<mod_name>.py` OR `<path>/<mod_name>/__init__.py` (supporting dotted names like `"pkg.sub"`). Return the first matching path, or `None`.',
    constraints: ['Check .py file and package __init__.py', 'Respect search_paths priority order'],
    starterCode: `def locate_module(mod_name, search_paths, fs_files):
    return None
`,
    solutionCode: `def locate_module(mod_name, search_paths, fs_files):
    rel = mod_name.replace(".", "/")
    for base in search_paths:
        b = base.rstrip("/")
        for cand in (f"{b}/{rel}.py", f"{b}/{rel}/__init__.py"):
            if cand in fs_files:
                return cand
    return None`,
    testCases: [
      {
        name: 'Finds module or package in sys.path order',
        testCode: `files = {"/lib/json.py", "/app/json/__init__.py", "/app/pkg/db.py"}
assert locate_module("json", ["/app", "/lib"], files) == "/app/json/__init__.py"
assert locate_module("pkg.db", ["/app", "/lib"], files) == "/app/pkg/db.py"
assert locate_module("missing", ["/app", "/lib"], files) is None`,
      },
    ],
    hint: 'Convert dots to `/` and check both `{b}/{rel}.py` and `{b}/{rel}/__init__.py`.',
  },

  // ================= CHAPTER 14 =================
  {
    id: 'fa-c14-1',
    number: 53,
    chapter: 14,
    title: 'OOP Portfolio Ledger with Dunder Methods',
    topics: ['OOP', '@property', 'Dunder Methods'],
    difficulty: 'Hard',
    prompt:
      'Create a `Portfolio` class initialized with an optional dict `{symbol: shares}` (no mutable default bug!). Implement `add(symbol, shares)` (raise `ValueError` if `shares <= 0`), `__len__`, `__contains__`, `__add__` (returns a NEW `Portfolio` without mutating either), and `@property total_shares`.',
    constraints: ['Avoid mutable default trap', 'Raise ValueError if shares <= 0', '__add__ must not mutate'],
    starterCode: `class Portfolio:
    def __init__(self, holdings=None):
        pass

    def add(self, symbol, shares):
        pass
`,
    solutionCode: `class Portfolio:
    def __init__(self, holdings=None):
        self.holdings = dict(holdings) if holdings else {}

    def add(self, symbol, shares):
        if shares <= 0:
            raise ValueError("shares must be positive")
        self.holdings[symbol] = self.holdings.get(symbol, 0) + shares

    def __len__(self):
        return len(self.holdings)

    def __contains__(self, symbol):
        return symbol in self.holdings

    def __add__(self, other):
        merged = dict(self.holdings)
        for sym, sh in other.holdings.items():
            merged[sym] = merged.get(sym, 0) + sh
        return Portfolio(merged)

    @property
    def total_shares(self):
        return sum(self.holdings.values())`,
    testCases: [
      {
        name: 'Supports add, len, in, +, and total_shares',
        testCode: `a = Portfolio({"AAPL": 5, "MSFT": 3})
b = Portfolio({"AAPL": 2, "GOOG": 4})
c = a + b
assert "GOOG" in c and "GOOG" not in a
assert len(c) == 3 and c.total_shares == 14 and a.total_shares == 8`,
      },
    ],
    hint: 'Use `holdings=None` in `__init__` and `self.holdings = dict(holdings) if holdings else {}`.',
  },
  {
    id: 'fa-c14-2',
    number: 54,
    chapter: 14,
    title: 'Polymorphic Shape Hierarchy + Duck Typing',
    topics: ['Inheritance', 'super()', 'Polymorphism'],
    difficulty: 'Hard',
    prompt:
      'Create a base class `Shape(name)` with `area()` raising `NotImplementedError`. Subclass `Rectangle(w, h)` (name `"Rectangle"`) and `Circle(r)` (name `"Circle"`), calling `super().__init__(...)`. Also write `total_area(shapes)` that sums `.area()` across any objects with `.area()` (duck typing), rounded to 2 decimals.',
    constraints: ['Use super().__init__', 'Circle uses math.pi * r ** 2'],
    starterCode: `import math

class Shape:
    def __init__(self, name):
        self.name = name
    def area(self):
        raise NotImplementedError
`,
    solutionCode: `import math

class Shape:
    def __init__(self, name):
        self.name = name
    def area(self):
        raise NotImplementedError

class Rectangle(Shape):
    def __init__(self, w, h):
        super().__init__("Rectangle")
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

class Circle(Shape):
    def __init__(self, r):
        super().__init__("Circle")
        self.r = r
    def area(self):
        return math.pi * self.r ** 2

def total_area(shapes):
    return round(sum(s.area() for s in shapes), 2)`,
    testCases: [
      {
        name: 'Computes polymorphic & duck-typed total area',
        testCode: `class Custom:
    def area(self): return 10
assert total_area([Rectangle(3, 4), Circle(1), Custom()]) == 25.14`,
      },
    ],
    hint: 'Call `super().__init__("Rectangle")` and `super().__init__("Circle")`.',
  },
  {
    id: 'fa-c14-3',
    number: 55,
    chapter: 14,
    title: 'Matrix Class with __getitem__ & __eq__',
    topics: ['Dunder Methods', '__getitem__', '__eq__'],
    difficulty: 'Hard',
    prompt:
      'Implement `Matrix(rows)` storing a deep copy of a 2D list of numbers. Support `m[r, c]` (or `m[r]`) via `__getitem__`, `m1 == m2` via `__eq__`, and `m.transpose()` returning a new `Matrix`.',
    constraints: ['m[1, 2] returns row 1 col 2', 'm[1] returns row 1'],
    starterCode: `class Matrix:
    def __init__(self, rows):
        self.rows = [list(r) for r in rows]
`,
    solutionCode: `class Matrix:
    def __init__(self, rows):
        self.rows = [list(r) for r in rows]

    def __getitem__(self, idx):
        if isinstance(idx, tuple):
            r, c = idx
            return self.rows[r][c]
        return self.rows[idx]

    def __eq__(self, other):
        return isinstance(other, Matrix) and self.rows == other.rows

    def transpose(self):
        return Matrix([list(col) for col in zip(*self.rows)])`,
    testCases: [
      {
        name: 'Supports indexing, equality, and transpose',
        testCode: `m = Matrix([[1, 2, 3], [4, 5, 6]])
assert m[1, 2] == 6 and m[0] == [1, 2, 3]
assert m.transpose() == Matrix([[1, 4], [2, 5], [3, 6]])`,
      },
    ],
    hint: 'In `__getitem__(self, idx)`, check `if isinstance(idx, tuple):`.',
  },
  {
    id: 'fa-c14-4',
    number: 56,
    chapter: 14,
    title: 'Callable Pipeline Class (__call__)',
    topics: ['__call__', 'Composition', 'OOP'],
    difficulty: 'Hard',
    prompt:
      'Implement a class `DiscountChain(steps=())` where each step is a callable `(price) -> new_price`. Make instances callable via `__call__(self, price)` to apply steps in order and return `round(price, 2)`. Also implement `__len__`.',
    constraints: ['Instance can be called like chain(1000)', 'len(chain) returns number of steps'],
    starterCode: `class DiscountChain:
    def __init__(self, steps=()):
        self.steps = list(steps)
`,
    solutionCode: `class DiscountChain:
    def __init__(self, steps=()):
        self.steps = list(steps)

    def __len__(self):
        return len(self.steps)

    def __call__(self, price):
        val = price
        for fn in self.steps:
            val = fn(val)
        return round(val, 2)`,
    testCases: [
      {
        name: 'Executes callable chain and tracks length',
        testCode: `chain = DiscountChain([lambda p: p * 0.9, lambda p: p - 50])
assert len(chain) == 2
assert chain(1000) == 850.0`,
      },
    ],
    hint: 'Define `def __call__(self, price):` to loop over `self.steps`.',
  },

  // ================= CHAPTER 15 =================
  {
    id: 'fa-c15-1',
    number: 57,
    chapter: 15,
    title: 'Validated @property + @classmethod Constructor',
    topics: ['@property', '@classmethod', 'Validation'],
    difficulty: 'Hard',
    prompt:
      'Create `Employee(name, salary)` where `salary` is a `@property` with a `@salary.setter` that raises `ValueError` if `salary < 0`. Add `@classmethod from_csv(cls, line)` that parses `"Asha,85000"` into `cls("Asha", 85000.0)`.',
    constraints: ['Validate salary >= 0 in both __init__ and setter', 'from_csv returns an instance of cls'],
    starterCode: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
`,
    solutionCode: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, val):
        if val < 0:
            raise ValueError("salary cannot be negative")
        self._salary = float(val)

    @classmethod
    def from_csv(cls, line):
        name, sal = [p.strip() for p in line.split(",", 1)]
        return cls(name, float(sal))`,
    testCases: [
      {
        name: 'Constructs via from_csv and validates salary',
        testCode: `e = Employee.from_csv("Asha, 85000")
assert e.name == "Asha" and e.salary == 85000.0
ok = False
try:
    e.salary = -100
except ValueError:
    ok = True
assert ok is True`,
      },
    ],
    hint: 'Assign `self.salary = salary` in `__init__` so the setter validates on construction too.',
  },
  {
    id: 'fa-c15-2',
    number: 58,
    chapter: 15,
    title: 'Frozen @dataclass with field(default_factory)',
    topics: ['@dataclass', 'frozen', 'field'],
    difficulty: 'Hard',
    prompt:
      'Create a `@dataclass(frozen=True)` named `Order` with `order_id: str`, `items: tuple[str, ...] = ()`, and `meta: dict = field(default_factory=dict)`. Add a method `with_item(self, item)` that returns a NEW `Order` (using `dataclasses.replace`) with `item` appended to `items`.',
    constraints: ['frozen=True (attribute reassignment must fail)', 'No shared mutable default'],
    starterCode: `from dataclasses import dataclass, field, replace

@dataclass(frozen=True)
class Order:
    order_id: str
    items: tuple = ()
`,
    solutionCode: `from dataclasses import dataclass, field, replace

@dataclass(frozen=True)
class Order:
    order_id: str
    items: tuple = ()
    meta: dict = field(default_factory=dict)

    def with_item(self, item):
        return replace(self, items=self.items + (item,), meta=dict(self.meta))`,
    testCases: [
      {
        name: 'Creates immutable Order and returns updated copy',
        testCode: `o1 = Order("ORD-1", ("Pen",))
o2 = o1.with_item("Book")
assert o1.items == ("Pen",) and o2.items == ("Pen", "Book")
assert o1.meta is not o2.meta`,
      },
    ],
    hint: 'Use `replace(self, items=self.items + (item,))`.',
  },
  {
    id: 'fa-c15-3',
    number: 59,
    chapter: 15,
    title: 'Abstract Base Class Plugin Contract',
    topics: ['ABC', 'abstractmethod', 'OOP'],
    difficulty: 'Hard',
    prompt:
      'Create an Abstract Base Class `Exporter(ABC)` with `@abstractmethod def export(self, records)`. Subclass `CsvExporter` (returns `"k1,k2\\n..."` using keys of first dict, or `""` if empty) and `JsonExporter` (returns `json.dumps(records)`).',
    constraints: ['Instantiating Exporter() directly must raise TypeError', 'Both subclasses implement export()'],
    starterCode: `from abc import ABC, abstractmethod
import json

class Exporter(ABC):
    pass
`,
    solutionCode: `from abc import ABC, abstractmethod
import json

class Exporter(ABC):
    @abstractmethod
    def export(self, records):
        pass

class CsvExporter(Exporter):
    def export(self, records):
        if not records:
            return ""
        cols = list(records[0].keys())
        lines = [",".join(cols)]
        for r in records:
            lines.append(",".join(str(r[c]) for c in cols))
        return "\\n".join(lines)

class JsonExporter(Exporter):
    def export(self, records):
        return json.dumps(records)`,
    testCases: [
      {
        name: 'Enforces ABC and exports CSV & JSON',
        testCode: `ok = False
try:
    Exporter()
except TypeError:
    ok = True
assert ok is True
rows = [{"name": "Asha", "age": 28}]
assert CsvExporter().export(rows) == "name,age\\nAsha,28"
assert JsonExporter().export(rows) == '[{"name": "Asha", "age": 28}]'`,
      },
    ],
    hint: 'Inherit from `ABC` and decorate `export` with `@abstractmethod`.',
  },
  {
    id: 'fa-c15-4',
    number: 60,
    chapter: 15,
    title: 'Mixin + Metaclass Auto-Registry',
    topics: ['Metaclasses', 'Mixins', 'Advanced OOP'],
    difficulty: 'Expert',
    prompt:
      'Create a metaclass `RegistryMeta(type)` that automatically registers every concrete subclass in `RegistryMeta.registry[cls.__name__] = cls` (skipping the base class if `cls.__name__ == "BaseHandler"`). Create `BaseHandler(metaclass=RegistryMeta)` and verify subclasses auto-register.',
    constraints: ['Use a custom metaclass __new__', 'Skip registering BaseHandler itself'],
    starterCode: `class RegistryMeta(type):
    registry = {}
`,
    solutionCode: `class RegistryMeta(type):
    registry = {}
    def __new__(mcs, name, bases, namespace):
        cls = super().__new__(mcs, name, bases, namespace)
        if name != "BaseHandler":
            mcs.registry[name] = cls
        return cls

class BaseHandler(metaclass=RegistryMeta):
    pass`,
    testCases: [
      {
        name: 'Auto-registers subclasses via metaclass',
        testCode: `class WebhookHandler(BaseHandler): pass
class CronHandler(BaseHandler): pass
assert "BaseHandler" not in RegistryMeta.registry
assert RegistryMeta.registry["WebhookHandler"] is WebhookHandler
assert RegistryMeta.registry["CronHandler"] is CronHandler`,
      },
    ],
    hint: 'Override `__new__(mcs, name, bases, namespace)` on `RegistryMeta`.',
  },

  // ================= CHAPTER 16 =================
  {
    id: 'fa-c16-1',
    number: 61,
    chapter: 16,
    title: 'REST API Paginator with Error Resilience',
    topics: ['REST APIs', 'JSON', 'Exceptions', 'Loops'],
    difficulty: 'Hard',
    prompt:
      'Write `collect_api_items(get_page_fn, max_pages=10)` where `get_page_fn(page)` returns a JSON string `{"items": [...], "next_page": int | null}` or raises `RuntimeError` on transient failures. Stop if `next_page` is `None` or `max_pages` is reached; if `get_page_fn` raises `RuntimeError`, skip to `return` collected items so far? Wait: re-raise `RuntimeError` ONLY if page 1 fails, otherwise return partial items collected so far!',
    constraints: ['Parse JSON with json.loads', 'Re-raise if page 1 fails; return partial items if later page fails'],
    starterCode: `import json

def collect_api_items(get_page_fn, max_pages=10):
    return []
`,
    solutionCode: `import json

def collect_api_items(get_page_fn, max_pages=10):
    items = []
    page = 1
    for _ in range(max_pages):
        try:
            payload = json.loads(get_page_fn(page))
        except RuntimeError:
            if page == 1:
                raise
            break
        items.extend(payload.get("items", []))
        nxt = payload.get("next_page")
        if nxt is None:
            break
        page = nxt
    return items`,
    testCases: [
      {
        name: 'Collects paginated JSON and handles later-page failure',
        testCode: `def api(p):
    if p == 1: return '{"items": [1, 2], "next_page": 2}'
    if p == 2: return '{"items": [3], "next_page": 3}'
    raise RuntimeError("503")
assert collect_api_items(api) == [1, 2, 3]`,
      },
      {
        name: 'Re-raises when page 1 fails',
        testCode: `ok = False
try:
    collect_api_items(lambda p: (_ for _ in ()).throw(RuntimeError("down")))
except RuntimeError:
    ok = True
assert ok is True`,
      },
    ],
    hint: 'Check `if page == 1: raise` inside `except RuntimeError:`.',
  },
  {
    id: 'fa-c16-2',
    number: 62,
    chapter: 16,
    title: 'CSV Stream Aggregator (io.StringIO)',
    topics: ['csv.DictReader', 'Exceptions', 'Data I/O'],
    difficulty: 'Hard',
    prompt:
      'Write `summarize_csv(csv_text)` using `csv.DictReader(io.StringIO(csv_text))` that reads `"dept,salary"` rows, ignores rows with non-numeric or negative salary, and returns `{dept: round(avg_salary, 2)}`.',
    constraints: ['Use csv.DictReader', 'Skip invalid/negative salaries safely'],
    starterCode: `import csv, io

def summarize_csv(csv_text):
    return {}
`,
    solutionCode: `import csv, io

def summarize_csv(csv_text):
    totals = {}
    counts = {}
    for row in csv.DictReader(io.StringIO(csv_text.strip())):
        dept = (row.get("dept") or "").strip()
        try:
            sal = float(row.get("salary", ""))
        except ValueError:
            continue
        if not dept or sal < 0:
            continue
        totals[dept] = totals.get(dept, 0.0) + sal
        counts[dept] = counts.get(dept, 0) + 1
    return {d: round(totals[d] / counts[d], 2) for d in totals}`,
    testCases: [
      {
        name: 'Computes per-department average skipping bad rows',
        testCode: `txt = "dept,salary\\nEng,100\\nEng,150\\nHR,bad\\nHR,80"
assert summarize_csv(txt) == {"Eng": 125.0, "HR": 80.0}`,
      },
    ],
    hint: 'Maintain `totals` and `counts` dicts while iterating `csv.DictReader`.',
  },
  {
    id: 'fa-c16-3',
    number: 63,
    chapter: 16,
    title: 'XML Config Extractor',
    topics: ['xml.etree.ElementTree', 'Files & Formats'],
    difficulty: 'Hard',
    prompt:
      'Write `parse_xml_services(xml_str)` using `xml.etree.ElementTree` to parse `<services><service name="auth" port="8080" enabled="true"/>...</services>` and return a dict `{name: int(port)}` ONLY for services where `enabled="true"`.',
    constraints: ['Use xml.etree.ElementTree.fromstring', 'Filter enabled == "true" and cast port to int'],
    starterCode: `import xml.etree.ElementTree as ET

def parse_xml_services(xml_str):
    return {}
`,
    solutionCode: `import xml.etree.ElementTree as ET

def parse_xml_services(xml_str):
    root = ET.fromstring(xml_str)
    out = {}
    for el in root.findall("service"):
        if el.attrib.get("enabled") == "true":
            out[el.attrib["name"]] = int(el.attrib["port"])
    return out`,
    testCases: [
      {
        name: 'Extracts enabled services with integer ports',
        testCode: `xml = '<services><service name="auth" port="8080" enabled="true"/><service name="old" port="9000" enabled="false"/></services>'
assert parse_xml_services(xml) == {"auth": 8080}`,
      },
    ],
    hint: 'Iterate `root.findall("service")` and read `el.attrib`.',
  },
  {
    id: 'fa-c16-4',
    number: 64,
    chapter: 16,
    title: 'REST URL & Bearer Header Builder',
    topics: ['REST APIs', 'urllib.parse', 'Exceptions'],
    difficulty: 'Hard',
    prompt:
      'Write `build_api_request(base_url, endpoint, token=None, **params)` returning `(full_url, headers)`. Strip trailing `/` from `base_url` and leading `/` from `endpoint`. Append `?urlencode(params)` (sorted keys) only if `params` is non-empty. Include `"Authorization": f"Bearer {token}"` in `headers` if `token` is provided, plus `"Accept": "application/json"`.',
    constraints: ['Cleanly join base_url and endpoint without double //', 'Sort query params deterministically'],
    starterCode: `from urllib.parse import urlencode

def build_api_request(base_url, endpoint, token=None, **params):
    return ("", {})
`,
    solutionCode: `from urllib.parse import urlencode

def build_api_request(base_url, endpoint, token=None, **params):
    url = f"{base_url.rstrip('/')}/{endpoint.lstrip('/')}"
    if params:
        url += "?" + urlencode(sorted(params.items()))
    headers = {"Accept": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return url, headers`,
    testCases: [
      {
        name: 'Builds clean URL and auth headers',
        testCode: `u, h = build_api_request("https://api.x.com/", "/v1/items", token="abc", page=2, limit=10)
assert u == "https://api.x.com/v1/items?limit=10&page=2"
assert h == {"Accept": "application/json", "Authorization": "Bearer abc"}`,
      },
    ],
    hint: 'Use `urlencode(sorted(params.items()))`.',
  },

  // ================= CHAPTER 17 =================
  {
    id: 'fa-c17-1',
    number: 65,
    chapter: 17,
    title: 'Parameterized @retry Decorator with @wraps',
    topics: ['Decorators', 'Closures', 'Exceptions'],
    difficulty: 'Hard',
    prompt:
      'Write a decorator factory `retry(max_attempts=3, exceptions=(Exception,))` that retries a function up to `max_attempts` times if it raises any exception in `exceptions`. Preserve `__name__` and `__doc__` with `functools.wraps`. Re-raise the last exception if all attempts fail.',
    constraints: ['Accept @retry(max_attempts=..., exceptions=...)', 'Preserve __name__ and __doc__'],
    starterCode: `from functools import wraps

def retry(max_attempts=3, exceptions=(Exception,)):
    def decorator(fn):
        return fn
    return decorator
`,
    solutionCode: `from functools import wraps

def retry(max_attempts=3, exceptions=(Exception,)):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            last_err = None
            for _ in range(max_attempts):
                try:
                    return fn(*args, **kwargs)
                except exceptions as e:
                    last_err = e
            raise last_err
        return wrapper
    return decorator`,
    testCases: [
      {
        name: 'Retries transient errors and preserves metadata',
        testCode: `calls = {"n": 0}
@retry(max_attempts=3, exceptions=(ValueError,))
def flaky():
    """Flaky doc."""
    calls["n"] += 1
    if calls["n"] < 3:
        raise ValueError("temp")
    return "ok"
assert flaky() == "ok" and calls["n"] == 3
assert flaky.__name__ == "flaky" and flaky.__doc__ == "Flaky doc."`,
      },
    ],
    hint: 'Wrap `fn` inside `decorator` with `@wraps(fn)` and loop `for _ in range(max_attempts):`.',
  },
  {
    id: 'fa-c17-2',
    number: 66,
    chapter: 17,
    title: 'Lazy Log Stream Parser (Generators + Regex)',
    topics: ['Generators', 'Regex', 'yield'],
    difficulty: 'Expert',
    prompt:
      'Write a generator function `parse_errors(lines)` using `yield` and `re` that scans log lines formatted like `"[2026-12-30] ERROR auth: Invalid token (code=401)"`. Yield `{"service": ..., "code": int(...), "message": ...}` ONLY for `ERROR` lines containing `(code=<digits>)`.',
    constraints: ['Must be a generator function (use yield)', 'Convert code to int'],
    starterCode: `import re

def parse_errors(lines):
    if False:
        yield {}
`,
    solutionCode: `import re

_PAT = re.compile(r"^\\[[^\\]]+\\]\\s+ERROR\\s+(\\w+):\\s+(.+?)\\s+\\(code=(\\d+)\\)$")

def parse_errors(lines):
    for line in lines:
        m = _PAT.match(line.strip())
        if m:
            yield {"service": m.group(1), "message": m.group(2), "code": int(m.group(3))}`,
    testCases: [
      {
        name: 'Streams matching ERROR logs lazily',
        testCode: `import inspect
assert inspect.isgeneratorfunction(parse_errors)
logs = ["[2026] INFO api: ok", "[2026] ERROR auth: Bad token (code=401)", "[2026] ERROR db: no code"]
assert list(parse_errors(logs)) == [{"service": "auth", "message": "Bad token", "code": 401}]`,
      },
    ],
    hint: 'Use `re.compile` with 3 capture groups for service, message, and digits.',
  },
  {
    id: 'fa-c17-3',
    number: 67,
    chapter: 17,
    title: 'Context Manager Suppress & Capture (@contextmanager)',
    topics: ['contextlib', '@contextmanager', 'Exceptions'],
    difficulty: 'Hard',
    prompt:
      'Write a `@contextmanager` named `capture_error(exc_type)` that yields a dict `result = {"error": None}`. If `exc_type` is raised inside the `with` block, catch it, store the exception object in `result["error"]`, and suppress the crash; other exception types must propagate.',
    constraints: ['Use @contextmanager', 'Only catch exc_type'],
    starterCode: `from contextlib import contextmanager

@contextmanager
def capture_error(exc_type):
    yield {"error": None}
`,
    solutionCode: `from contextlib import contextmanager

@contextmanager
def capture_error(exc_type):
    result = {"error": None}
    try:
        yield result
    except exc_type as e:
        result["error"] = e`,
    testCases: [
      {
        name: 'Captures matching error and lets others propagate',
        testCode: `with capture_error(ZeroDivisionError) as res:
    _ = 1 / 0
assert isinstance(res["error"], ZeroDivisionError)`,
      },
    ],
    hint: 'Wrap `yield result` inside `try: ... except exc_type as e: result["error"] = e`.',
  },
  {
    id: 'fa-c17-4',
    number: 68,
    chapter: 17,
    title: 'Chunked Stream Generator with yield from',
    topics: ['Generators', 'itertools', 'yield from'],
    difficulty: 'Hard',
    prompt:
      'Write a generator `batch_stream(iterable, size)` that yields lists of up to `size` items from any lazy `iterable` (including another generator) without converting the whole iterable to a list in memory. Raise `ValueError` if `size <= 0`.',
    constraints: ['Must work on infinite/lazy iterators', 'Last batch may be smaller than size'],
    starterCode: `def batch_stream(iterable, size):
    if False:
        yield []
`,
    solutionCode: `from itertools import islice

def batch_stream(iterable, size):
    if size <= 0:
        raise ValueError("size must be positive")
    it = iter(iterable)
    while batch := list(islice(it, size)):
        yield batch`,
    testCases: [
      {
        name: 'Yields fixed-size batches from lazy generator',
        testCode: `import inspect
assert inspect.isgeneratorfunction(batch_stream)
assert list(batch_stream((x for x in range(7)), 3)) == [[0, 1, 2], [3, 4, 5], [6]]`,
      },
    ],
    hint: 'Use `itertools.islice(it, size)` with the walrus operator `while batch := list(islice(it, size)):`.',
  },

  // ================= CHAPTER 18 =================
  {
    id: 'fa-c18-1',
    number: 69,
    chapter: 18,
    title: 'Thread-Safe Account with threading.Lock',
    topics: ['threading.Lock', 'Race Conditions', 'Concurrency'],
    difficulty: 'Hard',
    prompt:
      'Implement `SafeCounter(start=0)` using `threading.Lock()` so `increment(n=1)` and `value()` are thread-safe. Run 5 threads each calling `increment(1)` 200 times and verify the final count is exact.',
    constraints: ['Use threading.Lock with `with self._lock:`', 'No lost updates under multi-threading'],
    starterCode: `import threading

class SafeCounter:
    def __init__(self, start=0):
        self._val = start
`,
    solutionCode: `import threading

class SafeCounter:
    def __init__(self, start=0):
        self._val = start
        self._lock = threading.Lock()

    def increment(self, n=1):
        with self._lock:
            self._val += n

    def value(self):
        with self._lock:
            return self._val`,
    testCases: [
      {
        name: 'Increments safely across multiple threads',
        testCode: `import threading
c = SafeCounter()
def worker():
    for _ in range(200):
        c.increment()
threads = [threading.Thread(target=worker) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
assert c.value() == 800`,
      },
    ],
    hint: 'Store `self._lock = threading.Lock()` and wrap reads/writes with `with self._lock:`.',
  },
  {
    id: 'fa-c18-2',
    number: 70,
    chapter: 18,
    title: 'Asyncio Concurrent Task Gatherer',
    topics: ['asyncio', 'async/await', 'gather'],
    difficulty: 'Hard',
    prompt:
      'Write `async def run_all(coros)` that runs all awaitables in `coros` concurrently using `asyncio.gather(..., return_exceptions=True)` and returns `(successes, errors)` where `successes` are non-Exception results and `errors` are Exception instances.',
    constraints: ['Use asyncio.gather with return_exceptions=True', 'Separate normal results from Exceptions'],
    starterCode: `import asyncio

async def run_all(coros):
    return [], []
`,
    solutionCode: `import asyncio

async def run_all(coros):
    results = await asyncio.gather(*coros, return_exceptions=True)
    ok = [r for r in results if not isinstance(r, Exception)]
    errs = [r for r in results if isinstance(r, Exception)]
    return ok, errs`,
    testCases: [
      {
        name: 'Collects successes and exceptions concurrently',
        testCode: `import asyncio
async def good(x): await asyncio.sleep(0.005); return x * 2
async def bad(): await asyncio.sleep(0.005); raise ValueError("fail")
ok, errs = await run_all([good(5), bad(), good(3)])
assert ok == [10, 6] and len(errs) == 1 and isinstance(errs[0], ValueError)`,
      },
    ],
    hint: 'Partition the list returned by `await asyncio.gather(*coros, return_exceptions=True)` using `isinstance(r, Exception)`.',
  },
  {
    id: 'fa-c18-3',
    number: 71,
    chapter: 18,
    title: 'ThreadPoolExecutor Map & Error Capture',
    topics: ['concurrent.futures', 'ThreadPoolExecutor', 'Exceptions'],
    difficulty: 'Hard',
    prompt:
      'Write `parallel_map_safe(fn, items, max_workers=4)` using `ThreadPoolExecutor` that submits `fn(item)` for each item, preserves original order, and returns a list of `{"item": item, "result": val, "error": None}` (or `"result": None, "error": str(e)` if `fn(item)` raises).',
    constraints: ['Use ThreadPoolExecutor and futures', 'Preserve input order and capture per-item errors'],
    starterCode: `from concurrent.futures import ThreadPoolExecutor

def parallel_map_safe(fn, items, max_workers=4):
    return []
`,
    solutionCode: `from concurrent.futures import ThreadPoolExecutor

def parallel_map_safe(fn, items, max_workers=4):
    out = []
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        futures = [(item, pool.submit(fn, item)) for item in items]
        for item, fut in futures:
            try:
                out.append({"item": item, "result": fut.result(), "error": None})
            except Exception as e:
                out.append({"item": item, "result": None, "error": str(e)})
    return out`,
    testCases: [
      {
        name: 'Preserves order and isolates per-task errors',
        testCode: `res = parallel_map_safe(lambda x: 10 // x, [2, 0, 5])
assert res[0] == {"item": 2, "result": 5, "error": None}
assert res[1]["result"] is None and "division" in res[1]["error"]
assert res[2] == {"item": 5, "result": 2, "error": None}`,
      },
    ],
    hint: 'Submit tasks in order with `pool.submit(fn, item)` and call `fut.result()` inside `try/except`.',
  },
  {
    id: 'fa-c18-4',
    number: 72,
    chapter: 18,
    title: 'Async Context Manager Timer (__aenter__ / __aexit__)',
    topics: ['asyncio', 'async with', '__aenter__'],
    difficulty: 'Expert',
    prompt:
      'Implement an async context manager `AsyncTimer` with `async def __aenter__(self)` and `async def __aexit__(self, exc_type, exc_val, exc_tb)` that records `self.elapsed_ms` using `time.perf_counter()` and `self.succeeded = exc_type is None`.',
    constraints: ['Implement __aenter__ and __aexit__', 'Do not suppress exceptions (return False)'],
    starterCode: `import time

class AsyncTimer:
    async def __aenter__(self):
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        return False
`,
    solutionCode: `import time

class AsyncTimer:
    async def __aenter__(self):
        self._start = time.perf_counter()
        self.elapsed_ms = 0.0
        self.succeeded = False
        return self

    async def __aexit__(self, exc_type, exc_val, exc_tb):
        self.elapsed_ms = (time.perf_counter() - self._start) * 1000
        self.succeeded = exc_type is None
        return False`,
    testCases: [
      {
        name: 'Measures async block elapsed_ms and success state',
        testCode: `import asyncio
async def test():
    async with AsyncTimer() as t:
        await asyncio.sleep(0.01)
    assert t.succeeded is True and t.elapsed_ms >= 0
await test()`,
      },
    ],
    hint: 'Capture `self._start = time.perf_counter()` in `__aenter__` and compute `(time.perf_counter() - self._start) * 1000` in `__aexit__`.',
  },

  // ================= CHAPTER 19 =================
  {
    id: 'fa-c19-1',
    number: 73,
    chapter: 19,
    title: 'Unit Test Suite with unittest.mock.patch',
    topics: ['unittest', 'MagicMock', 'Testing'],
    difficulty: 'Hard',
    prompt:
      'Given `fetch_and_double(client, key)` that calls `client.get_value(key)` and returns `val * 2` (raising `ValueError` if `val is None`), write `verify_client_behavior()` that tests BOTH cases using `unittest.mock.MagicMock` and returns `True` if assertions pass.',
    constraints: ['Use MagicMock to simulate both numeric return and None', 'Verify client.get_value was called with key'],
    starterCode: `from unittest.mock import MagicMock

def fetch_and_double(client, key):
    val = client.get_value(key)
    if val is None:
        raise ValueError("Missing key")
    return val * 2

def verify_client_behavior():
    return False
`,
    solutionCode: `from unittest.mock import MagicMock

def fetch_and_double(client, key):
    val = client.get_value(key)
    if val is None:
        raise ValueError("Missing key")
    return val * 2

def verify_client_behavior():
    c1 = MagicMock()
    c1.get_value.return_value = 21
    assert fetch_and_double(c1, "k1") == 42
    c1.get_value.assert_called_once_with("k1")

    c2 = MagicMock()
    c2.get_value.return_value = None
    try:
        fetch_and_double(c2, "k2")
        return False
    except ValueError:
        return True`,
    testCases: [
      {
        name: 'Verifies mocked happy path and ValueError path',
        testCode: `assert verify_client_behavior() is True`,
      },
    ],
    hint: 'Create `c1 = MagicMock()` with `c1.get_value.return_value = 21` and `c2` with `None`.',
  },
  {
    id: 'fa-c19-2',
    number: 74,
    chapter: 19,
    title: 'Parameterized SQLite Repository Class',
    topics: ['sqlite3', 'OOP', 'SQL Injection Safety'],
    difficulty: 'Hard',
    prompt:
      'Implement `UserStore(conn)` initialized with an open `sqlite3.Connection` that creates `CREATE TABLE IF NOT EXISTS users (name TEXT PRIMARY KEY, role TEXT)`. Implement `upsert(name, role)` (insert or replace using `?`) and `find_by_role(role)` returning a sorted list of `name` strings.',
    constraints: ['Use ? parameterized queries only', 'Support updating existing user role via upsert'],
    starterCode: `import sqlite3

class UserStore:
    def __init__(self, conn):
        pass

    def upsert(self, name, role):
        pass

    def find_by_role(self, role):
        return []
`,
    solutionCode: `import sqlite3

class UserStore:
    def __init__(self, conn):
        self.conn = conn
        self.conn.execute("CREATE TABLE IF NOT EXISTS users (name TEXT PRIMARY KEY, role TEXT)")

    def upsert(self, name, role):
        self.conn.execute("INSERT OR REPLACE INTO users (name, role) VALUES (?, ?)", (name, role))

    def find_by_role(self, role):
        rows = self.conn.execute("SELECT name FROM users WHERE role = ? ORDER BY name", (role,)).fetchall()
        return [r[0] for r in rows]`,
    testCases: [
      {
        name: 'Upserts and queries safely with ? parameters',
        testCode: `import sqlite3
with sqlite3.connect(":memory:") as conn:
    store = UserStore(conn)
    store.upsert("Zoe", "dev")
    store.upsert("Asha", "dev")
    store.upsert("Zoe", "lead")
    assert store.find_by_role("dev") == ["Asha"]
    assert store.find_by_role("lead") == ["Zoe"]`,
      },
    ],
    hint: 'Use `INSERT OR REPLACE INTO users (name, role) VALUES (?, ?)` and `ORDER BY name`.',
  },
  {
    id: 'fa-c19-3',
    number: 75,
    chapter: 19,
    title: 'Structured Log Level Filter & Counter',
    topics: ['logging', 'Custom Handler', 'Production'],
    difficulty: 'Hard',
    prompt:
      'Write `capture_logs(fn, min_level=logging.WARNING)` that attaches a custom `logging.Handler` to a logger named `"exam_app"`, runs `fn(logger)`, removes the handler in `finally:`, and returns a dict of `{levelname: count}` for all emitted records at or above `min_level`.',
    constraints: ['Always detach handler in finally:', 'Only count records >= min_level'],
    starterCode: `import logging

def capture_logs(fn, min_level=logging.WARNING):
    return {}
`,
    solutionCode: `import logging

def capture_logs(fn, min_level=logging.WARNING):
    counts = {}
    class _Counter(logging.Handler):
        def emit(self, record):
            counts[record.levelname] = counts.get(record.levelname, 0) + 1

    logger = logging.getLogger("exam_app")
    prev_level = logger.level
    logger.setLevel(min_level)
    handler = _Counter(level=min_level)
    logger.addHandler(handler)
    try:
        fn(logger)
    finally:
        logger.removeHandler(handler)
        logger.setLevel(prev_level)
    return counts`,
    testCases: [
      {
        name: 'Captures only WARNING+ logs and cleans up handler',
        testCode: `import logging
def run(log):
    log.info("skip me")
    log.warning("low disk")
    log.error("db down")
    log.error("retry failed")
assert capture_logs(run, logging.WARNING) == {"WARNING": 1, "ERROR": 2}`,
      },
    ],
    hint: 'Subclass `logging.Handler` overriding `emit(self, record)` and remove it in `finally:`.',
  },
  {
    id: 'fa-c19-4',
    number: 76,
    chapter: 19,
    title: 'Runtime Type Annotation Validator',
    topics: ['typing', '__annotations__', 'Decorators'],
    difficulty: 'Expert',
    prompt:
      'Write a decorator `@enforce_types` (using `functools.wraps` and `fn.__annotations__`) that checks positional & keyword arguments against their annotated types at runtime (when the annotation is a `type`, e.g. `int`, `str`, `float`). Raise `TypeError` if any argument does not match its annotation.',
    constraints: ['Preserve __name__ via @wraps', 'Check both positional and keyword args against fn.__annotations__'],
    starterCode: `from functools import wraps
import inspect

def enforce_types(fn):
    return fn
`,
    solutionCode: `from functools import wraps
import inspect

def enforce_types(fn):
    sig = inspect.signature(fn)
    anns = fn.__annotations__
    @wraps(fn)
    def wrapper(*args, **kwargs):
        bound = sig.bind(*args, **kwargs)
        bound.apply_defaults()
        for name, val in bound.arguments.items():
            expected = anns.get(name)
            if isinstance(expected, type) and not isinstance(val, expected):
                raise TypeError(f"{name} must be {expected.__name__}")
        return fn(*args, **kwargs)
    return wrapper`,
    testCases: [
      {
        name: 'Allows matching types and rejects wrong types',
        testCode: `@enforce_types
def repeat(text: str, times: int = 2) -> str:
    return text * times

assert repeat("py", 3) == "pypypy"
ok = False
try:
    repeat("py", "3")
except TypeError:
    ok = True
assert ok is True and repeat.__name__ == "repeat"`,
      },
    ],
    hint: 'Use `inspect.signature(fn).bind(*args, **kwargs)` to map every argument name to its value.',
  },
];
