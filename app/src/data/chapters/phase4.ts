import type { ChapterData } from '../../types/course';

export const PHASE_4_CHAPTERS: ChapterData[] = [
  {
    number: 14,
    title: 'OOP & Dunder Methods',
    phase: 'Object-Oriented Python',
    cheatSheet: [
      {
        id: 'ch14-class',
        chapter: 14,
        category: 'OOP',
        title: 'Class, __init__ & Dunder Methods',
        snippet: 'class Vec:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)\n    def __repr__(self): return f"Vec({self.x}, {self.y})"',
        note: 'Dunder (__double_underscore__) methods let your objects work with +, len(), print(), and `in`.',
      },
    ],
    lessons: [
      {
        id: 'ch14-l1',
        slug: 'classes-inheritance-dunders',
        lessonNumber: 1,
        title: 'Classes, Inheritance, Duck Typing & Dunder Methods',
        subtitle: 'Model business entities cleanly and make custom objects feel built-in.',
        duration: '9 min',
        level: 'Intermediate',
        youWillLearn: [
          'Class blueprint vs instance objects, `self`, and `__init__`',
          'Inheritance + `super().__init__()` vs Composition ("has-a")',
          'Polymorphism, Duck Typing, and Dunder methods (`__str__`, `__repr__`, `__len__`, `__add__`)',
        ],
        steps: [
          {
            id: 1,
            shortTitle: 'Blueprint & self',
            tag: 'OOP Basics',
            title: 'Classes are blueprints; `self` is the current instance',
            body: [
              'A `class` is a blueprint that bundles data (attributes) and behavior (methods) into one clean unit. When you call `acct_1 = Account(5000)`, Python constructs a new **instance** (real object) in memory and passes it automatically as the first parameter `self` into `__init__`.',
              'Inside any method, `self.balance` means "THIS specific account\'s balance" — so `acct_1` and `acct_2` never mix up each other\'s money.',
            ],
            analogy:
              'Think of a `class` like an architectural house blueprint, and **objects** (`acct_1`, `acct_2`) as the actual houses built from that blueprint. Changing the paint color of House 1 (`self.color`) doesn\'t change House 2.',
            keyPoints: [
              'Class names use `PascalCase` (`BankAccount`, `OrderItem`).',
              '`__init__` runs automatically every time you create a new object.',
              '`self` is always the first parameter of instance methods — Python passes it for you when you call `acct_1.deposit(100)`.',
            ],
            commonMistake:
              'Forgetting `self` in `def deposit(amount):` causes `TypeError: deposit() takes 1 positional argument but 2 were given` because Python secretly passes `self` as the 1st argument!',
            visual: {
              mode: 'memory',
              caption: 'One Account class -> multiple independent instances',
              items: [
                { label: 'acct_1.balance', value: '5000', sub: 'Instance 1', tone: 'blue' },
                { label: 'acct_2.balance', value: '1200', sub: 'Instance 2', tone: 'green' },
              ],
            },
            goodToKnow: 'Private-by-convention attributes use `_balance`; name-mangled attributes use `__balance`.',
            whatChanged: [{ type: 'add', label: 'Class vs instance separation' }],
          },
          {
            id: 2,
            shortTitle: 'Inheritance & Dunders',
            tag: 'Pythonic OOP',
            title: 'Inheritance, Duck Typing & Magic (Dunder) Methods',
            body: [
              'Subclasses inherit methods from a parent class (`class Dog(Animal):`) and call `super().__init__(...)` to initialize parent fields.',
              'Dunder methods plug your classes into Python syntax: `__str__` controls `print(obj)`, `__len__` enables `len(obj)`, and `__add__` enables `obj1 + obj2`.',
            ],
            predictQuiz: {
              question: 'Which dunder method makes `len(my_cart)` work on a custom `Cart` class?',
              options: ['__size__', '__len__', '__count__'],
              correctIndex: 1,
              explanation: 'Python’s `len(obj)` built-in calls `obj.__len__()` under the hood.',
            },
            visual: {
              mode: 'pipeline',
              caption: 'How Python operators dispatch to dunder methods',
              items: [
                { label: 'v1 + v2', sub: 'syntax', tone: 'blue' },
                { label: 'v1.__add__(v2)', sub: 'dunder call', tone: 'purple' },
                { label: 'Vec(4, 6)', sub: 'new object', tone: 'green' },
              ],
            },
            goodToKnow: 'Duck Typing: "If it walks like a duck and has `.area()`, Python doesn’t care what class it inherits from!"',
            whatChanged: [{ type: 'highlight', label: 'Operator overloading via dunders' }],
          },
        ],
        presets: [
          {
            id: 'account-chain',
            label: '1. Fluent Bank Account (#120)',
            note: 'From Cookbook #120: Method chaining by returning `self`.',
            code: `class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, x):\n        self.balance += x; return self\n    def withdraw(self, x):\n        self.balance -= x; return self\n\nprint("Balance:", Account().deposit(5000).withdraw(1200).balance)`,
          },
          {
            id: 'vec-dunder',
            label: '2. Vector + Overloading (#128)',
            note: 'From Cookbook #128.',
            code: `class Vec:\n    def __init__(self, x, y): self.x, self.y = x, y\n    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)\n    def __repr__(self): return f"Vec({self.x}, {self.y})"\n\nprint(Vec(1, 2) + Vec(3, 4))`,
          },
        ],
        challenge: {
          title: 'Try It: Custom Wallet with __len__ & __add__',
          prompt: 'Implement `Wallet(coins)` where `len(w)` returns `len(self.coins)` and `w1 + w2` returns a new `Wallet(self.coins + other.coins)`.',
          starterCode: `class Wallet:\n    def __init__(self, coins):\n        self.coins = list(coins)\n\n# Add __len__ and __add__\nw = Wallet([10, 20]) + Wallet([50])\nprint(w.coins)\n`,
          solutionCode: `class Wallet:\n    def __init__(self, coins):\n        self.coins = list(coins)\n    def __len__(self):\n        return len(self.coins)\n    def __add__(self, other):\n        return Wallet(self.coins + other.coins)`,
          testCode: `w1 = Wallet([10, 20])\nw2 = Wallet([50])\nw3 = w1 + w2\nassert len(w3) == 3 and w3.coins == [10, 20, 50]\nassert len(w1) == 2`,
          hint: 'Define `def __len__(self): return len(self.coins)` and `def __add__(self, other): return Wallet(self.coins + other.coins)`.',
        },
      },
    ],
  },
  {
    number: 15,
    title: 'Advanced OOP & Dataclasses',
    phase: 'Object-Oriented Python',
    cheatSheet: [
      {
        id: 'ch15-dc',
        chapter: 15,
        category: 'Advanced OOP',
        title: '@dataclass & @property',
        snippet: 'from dataclasses import dataclass, field\n@dataclass(frozen=True)\nclass Product:\n    name: str\n    price: float\n    tags: list[str] = field(default_factory=list)',
        note: '@dataclass auto-generates __init__, __repr__, and __eq__ cleanly.',
      },
    ],
    lessons: [
      {
        id: 'ch15-l1',
        slug: 'properties-classmethods-dataclasses',
        lessonNumber: 1,
        title: '@property, @classmethod, @staticmethod, ABCs & @dataclass',
        subtitle: 'Write clean, modern Python classes with zero boilerplate.',
        duration: '8 min',
        level: 'Intermediate',
        youWillLearn: [
          'Instance methods (`self`) vs `@classmethod` (`cls` alternate constructors) vs `@staticmethod`',
          'Using `@property` for computed or validated attributes',
          'Abstract Base Classes (`ABC`), Mixins, and `@dataclass` (including `frozen=True` & `field`)',
        ],
        steps: [
          {
            id: 1,
            shortTitle: '@property & Methods',
            tag: 'Decorators',
            title: 'Instance vs @classmethod vs @staticmethod & @property',
            body: [
              '`@property` lets you expose a computed or validated value like a plain attribute (`temp.f` instead of `temp.get_f()`), and add validation on assignment with `@prop.setter`.',
              '`@classmethod` receives the class `cls` instead of an instance `self` — perfect for alternate constructors like `Employee.from_csv(line)`. `@staticmethod` is a plain utility function grouped inside the class namespace.',
            ],
            analogy:
              'Think of `@property` like a car\'s digital speedometer: you just look at `car.speed` (like a simple variable), even though behind the scenes a sensor is calculating it dynamically.',
            keyPoints: [
              'Instance method (`self`): Needs a specific object\'s data.',
              '`@classmethod` (`cls`): Creates or configures the class itself.',
              '`@staticmethod`: Helper logic that doesn\'t need `self` or `cls`.',
            ],
            visual: {
              mode: 'memory',
              caption: 'The 3 method types in a Python class',
              items: [
                { label: 'Instance method', value: 'def pay(self)', sub: 'Reads/mutates object', tone: 'blue' },
                { label: '@classmethod', value: 'def from_str(cls, s)', sub: 'Alternate constructor', tone: 'amber' },
                { label: '@staticmethod', value: 'def is_valid(x)', sub: 'Pure helper', tone: 'green' },
              ],
            },
            goodToKnow: 'Never put a mutable list `tags: list = []` directly in a `@dataclass` — use `field(default_factory=list)`!',
            whatChanged: [{ type: 'add', label: '3 method flavors + @property' }],
          },
          {
            id: 2,
            shortTitle: '@dataclass & ABC',
            tag: 'Modern Python',
            title: 'Eliminate boilerplate with `@dataclass` & `ABC`',
            body: [
              '`@dataclass` automatically writes `__init__`, `__repr__`, and `__eq__` from type-annotated fields. Add `frozen=True` to make instances immutable!',
              'Abstract Base Classes (`from abc import ABC, abstractmethod`) enforce a contract so subclasses must implement required methods.',
            ],
            predictQuiz: {
              question: 'What does `@dataclass(frozen=True)` prevent after an object is created?',
              options: [
                'Calling methods on it',
                'Reassigning its attributes (raises FrozenInstanceError)',
                'Printing it',
              ],
              correctIndex: 1,
              explanation: '`frozen=True` makes the dataclass immutable — great for value objects and dict keys!',
            },
            visual: {
              mode: 'comparison',
              leftTitle: 'Manual Class (8 lines)',
              leftCode: 'class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n    def __repr__(self): ...',
              leftNote: 'Repetitive boilerplate',
              rightTitle: '@dataclass (4 lines)',
              rightCode: '@dataclass\nclass Product:\n    name: str\n    price: float',
              rightNote: 'Auto __init__, __repr__, __eq__!',
            },
            goodToKnow: 'Mixins are small classes (e.g. `JsonMixin`) that add one focused capability without deep inheritance.',
            whatChanged: [{ type: 'highlight', label: '@dataclass & frozen=True' }],
          },
        ],
        presets: [
          {
            id: 'prop-temp',
            label: '1. @property & @classmethod (#125, #126)',
            note: 'From Cookbook #125 & #126.',
            code: `class Temp:\n    def __init__(self, c): self.c = c\n    @property\n    def f(self): return self.c * 9 / 5 + 32\n\nprint("30C in F:", Temp(30).f)`,
          },
          {
            id: 'dc-demo',
            label: '2. @dataclass Product (#129)',
            note: 'From Cookbook #129.',
            code: `from dataclasses import dataclass\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n\np1 = Product("Laptop", 55000)\np2 = Product("Laptop", 55000)\nprint(p1, "| Equal?", p1 == p2)`,
          },
        ],
        challenge: {
          title: 'Try It: @dataclass with @property Total',
          prompt: 'Create a `@dataclass` named `LineItem` with `name: str`, `price: float`, and `qty: int = 1`, plus a `@property` `subtotal` returning `round(self.price * self.qty, 2)`.',
          starterCode: `from dataclasses import dataclass\n\n# Define LineItem dataclass with subtotal property\n`,
          solutionCode: `from dataclasses import dataclass\n\n@dataclass\nclass LineItem:\n    name: str\n    price: float\n    qty: int = 1\n\n    @property\n    def subtotal(self):\n        return round(self.price * self.qty, 2)`,
          testCode: `item = LineItem("Pen", 12.5, 4)\nassert item.subtotal == 50.0\nassert LineItem("Book", 99.0).qty == 1`,
          hint: 'Decorate `class LineItem:` with `@dataclass` and add `@property def subtotal(self):`.',
        },
      },
    ],
  },
];
