import { useState } from "react";

const topics = [
  {
    id: 1,
    title: "Comprehensions",
    color: "#4f46e5",
    sections: [
      {
        heading: "What are comprehensions?",
        body: `Comprehensions are concise expressions that build data structures (lists, sets, dictionaries) by describing their contents rather than using loops with append/add.`
      },
      {
        heading: "List comprehensions",
        body: `Syntax: [expression for var in iterable if condition]

- expression: transformation applied to each element
- for var in iterable: iterates over a sequence
- if condition (optional): filters elements

Examples:
  [x for x in range(10)]              → [0,1,2,...,9]
  [x*x for x in range(10)]            → [0,1,4,9,...,81]
  [x for x in range(10) if x%2==0]    → [0,2,4,6,8]
  [x*y for x in 'AB' for y in (1,2)]  → ['A','AA','B','BB']

Multiple for/if clauses are allowed in any order after the first for clause.
Nested comprehensions: [[x*x for x in range(4)] for y in range(4)]
— produces four SEPARATE sublists (not four references to the same list).`
      },
      {
        heading: "Set comprehensions",
        body: `Syntax: {expression for var in iterable if condition}

Uses curly braces; duplicates are automatically removed.
Elements must be hashable (immutable).

Examples:
  {x for x in range(10) if x%3!=0}    → {1,2,4,5,7,8}
  {x.upper() for x in 'Hello Boo!'}   → {'H','L','!','E','B',' ','O'}
  {list(range(x)) for x in range(3)}  → TypeError (lists are unhashable)`
      },
      {
        heading: "Hashability",
        body: `An object is hashable if it has:
  __hash__(self)  — returns a consistent integer hash
  __eq__(self, other) — determines equivalence

Sets and dict keys require hashable elements. Mutable objects (lists) cannot be hashed because mutation could change their hash, making them unfindable.

Rule: equivalent objects MUST have the same hash.`
      },
      {
        heading: "Dictionary comprehensions",
        body: `Syntax: {key_expr: value_expr for var in iterable if condition}

Keys must be hashable; values can be anything.

Examples:
  {x: len(x) for x in ['Boo','is','happy']}  → {'Boo':3,'is':2,'happy':5}
  {key: val for key, val in [('A',1),('B',2)]} → {'A':1,'B':2}
  {x.upper(): x.lower() for x in 'Hello Boo!'} — duplicate keys are eliminated`
      },
      {
        heading: "Generator comprehensions (no tuple comprehension!)",
        body: `(expression for var in iterable) creates a generator, NOT a tuple.
Python has no tuple comprehension.

To build a tuple from a comprehension:
  tuple(x*x for x in range(7))  → (0,1,4,9,16,25,36)

Generator comprehensions are lazy — they don't calculate values until asked.`
      },
      {
        heading: "Asymptotic analysis of list comprehensions",
        body: `def f(n):
    return [x * n for x in range(n)]

Time: O(n) — produces n values from range, n multiplications, n appends; each O(1).
Memory: O(n) — range uses O(1) (calculated on-the-fly), but the list stores n elements.

Key facts about lists:
- Element access by index: O(1) (contiguous memory + arithmetic)
- append to end: O(1) average
- insert at front: O(n) — must shift all existing elements`
      }
    ]
  },
  {
    id: 2,
    title: "Asymptotic Analysis",
    color: "#0891b2",
    sections: [
      {
        heading: "What is asymptotic analysis?",
        body: `A method of measuring how an algorithm's resource usage (time, memory) scales as the problem size grows — specifically as it approaches infinity. It ignores small-problem quirks and focuses on rate of growth.`
      },
      {
        heading: "O-notation (Big O)",
        body: `Definition: f(n) is O(g(n)) if there exist positive constants c and n₀ such that:
  f(n) ≤ c·g(n)  for all n ≥ n₀

In plain terms: g(n) is an upper bound on f(n), ignoring constant factors and small values of n.

Closest-fit O-notation rules:
1. No constant coefficients (say O(n), not O(3n))
2. No lower-order terms (say O(n²), not O(n²+n))
3. Of all valid fits, pick the slowest-growing one`
      },
      {
        heading: "Common growth rates (slowest to fastest)",
        body: `O(1)       — constant: same time regardless of n
O(log n)   — logarithmic: doubles n → adds 1 step
O(n)       — linear: doubles n → doubles time
O(n log n) — quasilinear: common in sorting
O(n²)      — quadratic: doubles n → quadruples time
O(2ⁿ)      — exponential: extremely slow

The constant O(1) is always eventually faster than any other class, no matter what the constant factors are. Logarithmic eventually beats linear, etc.`
      },
      {
        heading: "Proving O-notation",
        body: `Example: show 3n+4 is O(n).

Need: 3n+4 ≤ c·n for all n ≥ n₀

Let c = 4:
  3n+4 ≤ 4n
     4 ≤ n       (true for all n ≥ 4)

So let n₀ = 4. Proven: 3n+4 is O(n).`
      },
      {
        heading: "Measuring memory",
        body: `Same notation applies to space. A list of n integers:
- Length counter: O(1)
- Reference to memory block: O(1)
- n references in the block: O(n)
Total: O(1) + O(1) + O(n) = O(n)

Range of n integers: O(1) — only stores start, stop, step; calculates values on demand.

How to reason about memory:
- What stays constant as n grows? → contributes O(1)
- What grows linearly with n? → contributes O(n)`
      }
    ]
  },
  {
    id: 3,
    title: "Context Managers",
    color: "#059669",
    sections: [
      {
        heading: "The problem: automatic wrap-up",
        body: `Many operations need cleanup whether they succeed or fail (closing files, releasing resources). Without context managers:

def count_lines(file_path):
    the_file = open(file_path, 'r')
    try:
        return sum(1 for line in the_file)
    finally:
        the_file.close()    # Must always close

This works but is error-prone at scale.`
      },
      {
        heading: "The with statement",
        body: `The with statement automates wrap-up using a context manager:

def count_lines(file_path):
    with open(file_path, 'r') as the_file:
        return sum(1 for line in the_file)

When the with block exits (normally OR via exception), the file is closed automatically. The as clause stores the context manager in a variable.`
      },
      {
        heading: "Other context manager uses",
        body: `1. Exception checking in tests:
   with self.assertRaises(ValueError):
       minimum([])
   # Passes if ValueError is raised, fails otherwise

2. Redirecting output temporarily:
   with contextlib.redirect_stdout(io.StringIO()) as out:
       print_hello()
   # After the block, stdout is automatically restored

3. Sockets, HTTP connections, database connections — anything that needs guaranteed cleanup.`
      },
      {
        heading: "The context management protocol",
        body: `To make a class usable in a with statement, implement two dunder methods:

__enter__(self)
  Called when entering the with block.
  Its return value is stored in the as variable.
  Usually returns self.

__exit__(self, exc_type, exc_value, exc_traceback)
  Called when leaving the with block.
  If no exception: all three arguments are None.
  If exception occurred: arguments describe it.
  Return True to SUPPRESS the exception; anything else lets it propagate.`
      },
      {
        heading: "Example implementation",
        body: `class ExampleContextManager:
    def __init__(self, value):
        self.value = value

    def __enter__(self):
        print('Entering')
        return self            # stored in "as" variable

    def __exit__(self, exc_type, exc_value, exc_traceback):
        if exc_type is None:
            print('Exiting normally')
        else:
            print(f'Exiting due to {exc_type.__name__}')
        # returning nothing (None) = don't suppress exception

with ExampleContextManager('Boo') as ctx:
    print(ctx.value)
# Output: Entering → Boo → Exiting normally`
      }
    ]
  },
  {
    id: 4,
    title: "Databases & SQL",
    color: "#b45309",
    sections: [
      {
        heading: "What is a relational database?",
        body: `A relational database stores data elements that can be explicitly related to one another, organized into tables with rows and columns.

Table: a 2D structure dedicated to one kind of data element.
Row: one data element (e.g., one course).
Column: one attribute of that element (e.g., course_number).

Each column has a declared type (INTEGER, TEXT, etc.). Every table should have a primary key that uniquely identifies each row.`
      },
      {
        heading: "Primary keys, foreign keys, indexes",
        body: `Primary key: column(s) where the combination is always unique. Enforces row uniqueness; enables fast O(1) lookup (similar to a dict key).

Foreign key: a column that stores the primary key of a row in another table — the basis of relationships. Enforces referential integrity (can't reference a row that doesn't exist).

Index: an auxiliary data structure mapping keys → row locations. Like a Python dict. Speeds up lookups but costs extra storage and slows writes.

Cardinality:
  One-to-one: each row in A relates to one row in B
  One-to-many: one row in A, many in B
  Many-to-many: requires a separate enrollment/junction table`
      },
      {
        heading: "SQLite and sqlite3",
        body: `SQLite is an embedded database (runs inside your program, no separate server). Access via Python's sqlite3 module.

import sqlite3
connection = sqlite3.connect(':memory:')  # in-memory DB

# Execute SQL
connection.execute('CREATE TABLE ...')

# Query → cursor → fetch rows as tuples
cursor = connection.execute('SELECT name FROM person;')
row = cursor.fetchone()   # one row at a time, or None when done
cursor.close()`
      },
      {
        heading: "Core SQL statements",
        body: `CREATE TABLE person(
    person_id INTEGER NOT NULL PRIMARY KEY,
    name TEXT NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 0)
) STRICT;

INSERT INTO person (person_id, name, age)
VALUES (1, 'Boo', 13);

SELECT name, age FROM person WHERE age < 40 ORDER BY age ASC;

UPDATE person SET age = age + 1 WHERE person_id = 2;

DELETE FROM person WHERE person_id = 3;

Constraints: NOT NULL, UNIQUE, CHECK(expr), PRIMARY KEY, FOREIGN KEY
NULL: represents missing data. Use IS NULL / IS NOT NULL, not = NULL.`
      },
      {
        heading: "Joins and relationships",
        body: `INNER JOIN combines rows from multiple tables where a condition holds:

SELECT s.name
FROM student AS s
     INNER JOIN enrollment AS e ON e.student_id = s.student_id
     INNER JOIN course AS c ON c.course_id = e.course_id
WHERE c.course_number = 'ICS 33';

This links tables through foreign keys to answer questions across related data.`
      },
      {
        heading: "Parameterized queries and transactions",
        body: `NEVER build SQL by string concatenation — injection attacks!

Positional:
  connection.execute('INSERT INTO p (name,age) VALUES (?,?)', ('Boo', 13))

Named:
  connection.execute('INSERT INTO p (name,age) VALUES (:name,:age)',
                     {'name':'Boo','age':13})

Transactions: sequences of changes that succeed or fail atomically.
  connection.execute('INSERT ...')
  connection.commit()   # makes changes permanent
  # or connection.rollback() to undo

SQLite allows multiple simultaneous readers but only one writer (SQLITE_BUSY error if blocked).`
      }
    ]
  },
  {
    id: 5,
    title: "Searching",
    color: "#7c3aed",
    sections: [
      {
        heading: "The searching problem",
        body: `Given a data structure and a search key, find the key within the structure (or determine it isn't there). The right algorithm depends on how elements are organized.

Python list internals:
- Stores a reference to a contiguous block of references
- Also stores length (size) and capacity
- Element at index i: address = base + i × (reference size) → O(1) access`
      },
      {
        heading: "Sequential (linear) search",
        body: `Algorithm: check index 0, 1, 2, ... until found or exhausted.

def sequential_search(items, key):
    for index in range(len(items)):
        if items[index] == key:
            return index
    return None

Works on any list, sorted or not.

Analysis:
  Memory: O(1) — only one index variable
  Time (worst): O(n) — must check every element
  Time (best): O(1) — found at index 0
  Time (average): O(n) — check n/2 elements on average`
      },
      {
        heading: "Binary search",
        body: `Requires a sorted list. Strategy: check the middle element; if not found, eliminate half the remaining elements based on ordering.

def binary_search(items, key):
    first, last = 0, len(items) - 1
    while first <= last:
        middle = (first + last) // 2
        if items[middle] == key:   return middle
        elif items[middle] > key:  last = middle - 1
        else:                      first = middle + 1
    return None

Time (worst): O(log n) — each step halves the search space
Memory: O(1) — three integer variables`
      },
      {
        heading: "Comparing the algorithms",
        body: `Sequential: O(n) time, O(1) memory. Works on any list.
Binary: O(log n) time, O(1) memory. Requires sorted list.

How much better is O(log n)?
  n = 1,000,000 → log₂(n) ≈ 20 comparisons
  n = 1,000,000,000 → log₂(n) ≈ 30 comparisons

The base of the logarithm doesn't matter in O-notation:
  log_a(n) / log_b(n) = log_b(a) (a constant)
  So O(log₂ n) = O(log₁₀ n) = O(log n)

Why not always use binary search?
- Maintaining a sorted list is expensive: inserting or deleting takes O(n) (shifting elements)
- Initial sorting costs O(n log n)
- Only worthwhile if many searches, few modifications`
      }
    ]
  },
  {
    id: 6,
    title: "Modules & Namespaces",
    color: "#be185d",
    sections: [
      {
        heading: "Namespaces and dictionaries",
        body: `Python stores every name in a dictionary. The module's global variables are attributes in the module's dictionary (__dict__). The built-ins live in __builtins__ (also a dict).

dir()              → list of names in current scope
globals()          → dict of global names
locals()           → dict of local names (inside functions)

These are live references — modifying them modifies what's accessible.`
      },
      {
        heading: "LEGB rule (name resolution)",
        body: `When Python encounters a name, it searches in order:

L — Local: variables defined in the current function
E — Enclosing: variables in any enclosing function scopes
G — Global: variables at the top level of the current module
B — Built-in: names in Python's builtins module

First match wins. A name can shadow (hide) one found later in the chain.`
      },
      {
        heading: "Import mechanics",
        body: `import math
  → adds 'math' to current namespace; math is a module object with its own __dict__

from math import sqrt
  → adds only 'sqrt' to current namespace; 'math' is NOT in namespace

import math as m
  → adds 'm' to namespace; m is m2 when imported again (same underlying module object)

Key facts:
- A module is only loaded ONCE per interpreter session (subsequent imports reuse it)
- from module import * pollutes the namespace with all of the module's attributes — avoid
- Imports can appear inside functions (module becomes a local variable in that scope)`
      },
      {
        heading: "Module attributes",
        body: `Modules have __dict__ (their attribute dictionary), __name__, __doc__, etc.

Special: __name__ == '__main__' when a module is run directly (not imported).
This is why if __name__ == '__main__': guards are useful.

Attributes can be added or removed at runtime:
  __builtins__['booize'] = lambda x: f'Boo says {x}'
  booize('Hello')  # works!
(Never do this in real code — just illustrative of how dynamic Python is.)`
      }
    ]
  },
  {
    id: 7,
    title: "Classes & Objects",
    color: "#0e7490",
    sections: [
      {
        heading: "Object and class dictionaries",
        body: `Every object has a __dict__ storing its instance attributes.
Every class has a __dict__ (actually a mappingproxy) storing class attributes and methods.

t = Thing()
t.name = 'Boo'        → stored in t.__dict__
Thing.MAX = 30        → stored in Thing.__dict__

Attribute lookup on an object:
1. Check object's __dict__
2. Check class's __dict__
3. Check base classes in MRO order
4. Raise AttributeError`
      },
      {
        heading: "Class vs instance attributes",
        body: `Class attributes: defined directly in the class body; shared by all objects.
Instance attributes: defined in __init__ (or any method) via self.x = ...; unique per object.

class Widget:
    _count = 0           # class attribute (shared)
    def __init__(self, id):
        self._id = id    # instance attribute (per-object)
        Widget._count += 1

If the same name appears in both, the instance attribute wins when accessed on an object.`
      },
      {
        heading: "Static methods and class methods",
        body: `@staticmethod — no self or cls parameter; called on the class or any object.
  Used for utility functions related to the class but not needing any specific object.
  Widget.widget_count()

@classmethod — receives cls (the class itself) as first parameter.
  Used for factory methods or operations on the class as a whole.

  class Point:
      @classmethod
      def from_cartesian(cls, x, y):
          return cls(x, y)  # cls is Point (or a subclass)`
      }
    ]
  },
  {
    id: 8,
    title: "Functions & Parameters",
    color: "#d97706",
    sections: [
      {
        heading: "Positional vs keyword arguments",
        body: `subtract(18, 7)          # positional
subtract(18, m=7)        # mixed
subtract(n=18, m=7)      # all keyword (order doesn't matter)
subtract(m=18, n=7)      # reversed keyword args — valid!

Rules:
- Positional arguments must come before keyword arguments
- Same keyword can't be specified twice`
      },
      {
        heading: "Iterable and dictionary unpacking",
        body: `things = [18, 7]
subtract(*things)        # same as subtract(18, 7)
                         # * unpacks iterable into positional args

d = {'n': 18, 'm': 7}
subtract(**d)            # same as subtract(n=18, m=7)
                         # ** unpacks dict into keyword args

Combined:
subtract(*[18], **{'m': 7})  → subtract(18, m=7)`
      },
      {
        heading: "Default arguments",
        body: `def read_integer(prompt='Enter an integer:'):
    return int(input(f'{prompt} '))

- Parameters with defaults are optional; must come after required params.
- DEFAULT VALUES ARE EVALUATED ONCE AT DEFINITION TIME.
  Never use mutable defaults:
    def bad(lst=[]):  # same list object reused across calls!
    def good(lst=None):
        if lst is None: lst = []`
      },
      {
        heading: "Tuple-packing and keyword-only parameters",
        body: `def f(*args):     # args is a tuple of all extra positional args
def f(**kwargs):  # kwargs is a dict of all extra keyword args
def f(*args, **kwargs):  # accepts anything

Keyword-only (after *):
  def subtract(n, m, *, minimum=None):
    # minimum can ONLY be passed by keyword: subtract(11,7,minimum=0)

Positional-only (before /):
  def subtract(n, m, /, minimum=None):
    # n and m can ONLY be passed positionally

Combined:
  def f(n, m, /, *, minimum=None):
    # n,m positional-only; minimum keyword-only`
      }
    ]
  },
  {
    id: 9,
    title: "Iteration",
    color: "#1d4ed8",
    sections: [
      {
        heading: "Iterables vs iterators",
        body: `Iterable: an object that can produce a sequence of values when iterated.
  Has an __iter__ method returning an iterator.

Iterator: an object managing the process of producing those values.
  Has __next__ returning the next value, or raising StopIteration.
  Has __iter__ returning itself (so iterators are also iterable).

Why two concepts? A list can be iterated multiple times simultaneously (e.g., nested comprehension); each iteration gets its own separate iterator object.`
      },
      {
        heading: "Manual iteration",
        body: `values = [1, 2, 3]
i = iter(values)      # calls values.__iter__()
next(i)               # calls i.__next__() → 1
next(i)               # → 2
next(i)               # → 3
next(i)               # raises StopIteration

list_iterator stores only: reference to list + current index.
Memory: O(1). Each next() call: O(1).`
      },
      {
        heading: "The iterable/iterator protocol",
        body: `Iterable protocol (just one method):
  __iter__(self) → returns an iterator

Iterator protocol (two methods):
  __next__(self) → next value, or raise StopIteration
  __iter__(self) → return self

To make your class iterable:
1. Add __iter__ returning an iterator object (often a separate class, or a generator)
2. That iterator class needs __next__ and __iter__`
      },
      {
        heading: "MyRange example",
        body: `class MyRange:
    def __init__(self, start, stop=None, step=None, /):
        if stop is None: stop, start = start, 0
        if step is None: step = 1
        self._start, self._stop, self._step = start, stop, step

    def __iter__(self):
        return MyRangeIterator(self)

class MyRangeIterator:
    def __init__(self, myrange):
        self._myrange = myrange
        self._next = myrange.start()

    def __iter__(self): return self

    def __next__(self):
        if self._next >= self._myrange.stop():
            raise StopIteration
        result = self._next
        self._next += self._myrange.step()
        return result

Time/Memory: O(1) construction, O(n) full iteration, O(1) memory throughout.`
      }
    ]
  },
  {
    id: 10,
    title: "Generators",
    color: "#6d28d9",
    sections: [
      {
        heading: "What is a generator?",
        body: `A generator function contains at least one yield statement. Calling it returns a generator object (an iterator) without executing the body. The body runs in pieces:
- Start executing until the first yield → that value is returned
- Pause, remembering all local variables
- Resume from exactly that point when next() is called again
- Raise StopIteration when the function exits normally`
      },
      {
        heading: "yield and yield from",
        body: `def int_sequence(start, end):
    current = start
    while current < end:
        yield current       # pause here, return current
        current += 1        # resumes here on next() call

# Usage:
list(int_sequence(3, 6))  → [3, 4, 5]
for x in int_sequence(3, 6): ...  # also works

yield from iterable
  Equivalent to: for x in iterable: yield x
  Cleaner way to forward all values from another iterable.

  def concatenate(*sequences):
      for seq in sequences:
          yield from seq`
      },
      {
        heading: "Generators vs iterators",
        body: `Generators are easier to write for naturally sequential problems:

Generator function (clean):
  def int_sequence(start, end):
      current = start
      while current < end:
          yield current
          current += 1

Iterator class (more boilerplate):
  class IntSequence:
      def __init__(self, start, end): ...
      def __iter__(self): return self
      def __next__(self):
          if self._current >= self._end: raise StopIteration
          result = self._current; self._current += 1; return result`
      },
      {
        heading: "Lazy evaluation and infinite generators",
        body: `Generators produce values one at a time, only when asked. This enables:

1. Processing huge files with O(1) memory:
   def read_lines(path):
       with open(path) as f:
           for line in f:
               yield line

2. Infinite sequences (safe because they're lazy):
   def sequence(start=0):
       current = start
       while True:
           yield current; current += 1

   list(sequence())  # runs forever — don't materialize!
   next(iter(sequence()))  # safely gets just the first value`
      }
    ]
  },
  {
    id: 11,
    title: "Using & Combining Generators",
    color: "#047857",
    sections: [
      {
        heading: "Generator comprehensions",
        body: `(expression for var in iterable if condition)
→ returns a generator (lazy), not a list

i = (x*x for x in range(3))
next(i)  → 0; next(i) → 1; next(i) → 4; next(i) → StopIteration

Cost of creating a generator comprehension: O(1) — no work is done yet.
This makes (x*x for x in range(100_000_000)) nearly instantaneous to create.

Use generator comprehensions instead of list comprehensions when you only need to iterate once or don't need random access — saves memory.`
      },
      {
        heading: "Combining generators (pipelines)",
        body: `Generators compose naturally because each is just an iterator:

def take(count, values):
    i = iter(values)
    for _ in range(count):
        try: yield next(i)
        except StopIteration: break

# Pipeline: sequence → take → list
list(take(5, sequence(11)))  → [11, 12, 13, 14, 15]

Values flow one at a time: list asks take for a value → take asks sequence → sequence computes it. Only one value exists in memory at each step.`
      },
      {
        heading: "Built-in higher-order iterators",
        body: `map(f, iterable)        — applies f to each element lazily
filter(f, iterable)     — yields elements where f returns truthy
enumerate(iterable)     — yields (index, value) pairs
zip(it1, it2, ...)      — yields tuples of one element from each
any(iterable)           — True if any element is truthy (short-circuits)
all(iterable)           — True if all elements are truthy (short-circuits)

itertools module:
  itertools.islice(it, n)       — like take(n, ...)
  itertools.count(start, step)  — infinite counting sequence
  itertools.repeat(val, n)      — repeat a value n times
  itertools.chain(*iterables)   — concatenate iterables`
      }
    ]
  },
  {
    id: 12,
    title: "Python Data Model",
    color: "#9d174d",
    sections: [
      {
        heading: "The data model concept",
        body: `The Python data model is the collection of mechanisms (mostly dunder methods) that govern how objects interact. Almost every Python operation calls at least one dunder method behind the scenes. By implementing these, you make your objects behave like built-in types.`
      },
      {
        heading: "Lengths and truthiness",
        body: `__len__(self) → int: enables len(obj) and affects truthiness.
__bool__(self) → bool: directly controls truthiness.

Truthiness determination order:
  1. __bool__ if defined → its result
  2. __len__ if defined → True if nonzero, False if zero
  3. Otherwise → always True

MyRange.__len__: return max(0, math.ceil((stop - start) / step))
  → O(1) time and memory (formula, not iteration!)`
      },
      {
        heading: "Indexing and slicing",
        body: `__getitem__(self, index): enables obj[index] or obj[start:stop:step]
__setitem__(self, index, value): enables obj[index] = value
__delitem__(self, index): enables del obj[index]

Slicing passes a slice object to __getitem__:
  s = slice(1, 17, 6)
  s.start, s.stop, s.step  → (1, 17, 6)
  s.indices(length)         → adjusted (start, stop, step) for a given length

Sequence protocol: having both __len__ and __getitem__ (with int indices) automatically makes objects iterable, reversible, and supports "in" operator — even without __iter__.`
      },
      {
        heading: "Hashing and equality",
        body: `__hash__(self) → int: makes objects hashable (usable in sets/dict keys).
__eq__(self, other) → bool/NotImplemented: defines ==
__ne__(self, other) → bool/NotImplemented: defines != (auto-derived from __eq__)

CRITICAL RULE: if a == b, then hash(a) must == hash(b).
  (Reverse not required: different objects may share a hash — "collision".)

If you write __eq__ without __hash__, Python sets __hash__ = None (unhashable).
Default: identity-based equality and hash (memory address).

Good __hash__ implementation:
  def __hash__(self):
      return hash((self._start, self._stop, self._step))`
      },
      {
        heading: "Comparison operators",
        body: `__lt__(self, other): <       __le__(self, other): <=
__gt__(self, other): >       __ge__(self, other): >=

Python auto-derives opposites:
  t1 < t2 tries t1.__lt__(t2) first; if NotImplemented, tries t2.__gt__(t1)

No defaults for relational comparisons — only equality has a default (identity).`
      },
      {
        heading: "Arithmetic operators",
        body: `Unary: __pos__ (+x), __neg__ (-x)
Binary: __add__, __sub__, __mul__, __truediv__, __floordiv__, __pow__
Reflected: __radd__, __rsub__, etc.
  — called when left operand doesn't support the operation
  — 1 + Thing(3) → int.__add__ fails → Thing.__radd__(1) is tried
Augmented: __iadd__ (+=), __isub__ (-=), etc.
  — modify self in-place and return self (or NotImplemented)
  — only useful for mutable objects; immutable types can skip these`
      }
    ]
  },
  {
    id: 13,
    title: "Inheritance",
    color: "#c2410c",
    sections: [
      {
        heading: "Why inheritance?",
        body: `Inheritance lets you say "class Y is just like class X, except for these differences," avoiding code duplication. Derived class Y inherits all attributes and methods from base class X automatically.

Three effects:
1. Y can ADD new methods/attributes not in X
2. Y can OVERRIDE methods from X with different behavior
3. Y cannot REMOVE methods from X (Liskov substitution principle)`
      },
      {
        heading: "Single inheritance mechanics",
        body: `class Derived(Base):
    def new_method(self): ...         # adds new method
    def existing_method(self): ...    # overrides Base's version

d = Derived()
d.new_method()       # found in Derived's __dict__
d.existing_method()  # found in Derived's __dict__ (overrides Base)
d.base_only()        # not in Derived → found in Base's __dict__

super().method()  — calls the base class version of a method from within the derived class.`
      },
      {
        heading: "Method Resolution Order (MRO)",
        body: `Each class has a __mro__ tuple: the order in which class dictionaries are checked during attribute lookup.

Thing.__mro__  → (Thing, object)
Sub.__mro__    → (Sub, Thing, object)

For multiple inheritance: class C(A, B) — Python uses the C3 algorithm to linearize.

Derived12(Base1, Base2).__mro__  → (Derived12, Base1, Base2, object)
Derived21(Base2, Base1).__mro__  → (Derived21, Base2, Base1, object)

This explains why Derived12().both() calls Base1.both — Base1 comes first in the MRO.`
      },
      {
        heading: "isinstance and issubclass",
        body: `type(obj) is MyClass     — True only if obj's type IS exactly MyClass
isinstance(obj, MyClass) — True if obj's type IS MyClass or any subclass of it

Use isinstance for type checking (reflects inheritance hierarchy).
Use type() is only when you need the exact type.

isinstance(d, Base)    → True  (d is a Derived, which IS-A Base)
isinstance(d, object)  → True  (everything inherits from object)`
      },
      {
        heading: "Inheritance and exceptions",
        body: `Custom exceptions use inheritance to categorize errors:

class CustomValueError(ValueError): pass

try:
    raise CustomValueError
except CustomValueError:    # more specific first
    print('Custom value error')
except ValueError:          # less specific after
    print('Value error')

An except clause catches any exception that is an instance of the named class — meaning any subclass too. So order matters: put more specific classes before general ones.`
      }
    ]
  },
  {
    id: 14,
    title: "Recursion",
    color: "#4338ca",
    sections: [
      {
        heading: "Recursion fundamentals",
        body: `A function is recursive when part of its execution is another call to itself. Key terms:
  Base case: the simplest version of the problem with a known answer (tide turns here)
  Recursive case: reduces the problem to a smaller version and calls itself

def factorial(n):
    if n == 0: return 1          # base case
    else: return n * factorial(n-1)  # recursive case

Single recursion: each call makes at most one recursive call.
Direct recursion: the function calls itself.
Multiple recursion: a single call leads to multiple recursive calls (e.g., fibonacci).`
      },
      {
        heading: "The run-time stack",
        body: `Each active function call stores its local state on the "run-time stack." Python limits this depth (≈1000 by default). Exceeding it raises RecursionError.

factorial(5) analysis:
  Time: O(n) — n+1 calls, n multiplications
  Memory: O(n) — n+1 frames on the stack simultaneously

This means recursion uses linear memory even for problems where a loop would use O(1) memory.`
      },
      {
        heading: "Tail recursion",
        body: `A tail call: the recursive call is the LAST thing the function does — its result becomes the caller's result directly.

# Tail-recursive factorial with accumulator:
def factorial(n):
    def factorial_tail(n, product):
        if n == 2: return product * 2
        return factorial_tail(n-1, product * n)  # tail call!
    if n <= 1: return 1
    return factorial_tail(n, 1)

Potential benefit: O(1) memory (no need to remember state after the call).
Python DOES NOT perform tail call elimination — you still hit the depth limit. Use loops for Python.`
      },
      {
        heading: "Multiple recursion (Fibonacci)",
        body: `def fibonacci(n):
    if n < 2: return n
    return fibonacci(n-1) + fibonacci(n-2)

Problem: fibonacci(5) computes fibonacci(3) TWICE, fibonacci(2) THREE times, etc.
Time: O(F(n)) — exponential! Completely impractical for n > ~35.`
      },
      {
        heading: "Memoization",
        body: `Cache previously computed results to avoid recomputation.

def fibonacci(n):
    results = [None] * max(n+1, 2)
    results[0], results[1] = 0, 1
    def fib_memo(n):
        if results[n] is not None: return results[n]
        result = fib_memo(n-1) + fib_memo(n-2)
        results[n] = result
        return result
    return fib_memo(n)

Time: O(n). Memory: O(n). Works because fibonacci has optimal substructure — the result depends only on its inputs.`
      },
      {
        heading: "Dynamic programming",
        body: `Build up results from the bottom (smallest subproblems first), avoiding recursion entirely.

def fibonacci(n):
    if n == 0: return 0
    if n == 1: return 1
    previous, current = 0, 1
    for i in range(2, n+1):
        previous, current = current, previous + current
    return current

Time: O(n). Memory: O(1) — only two variables needed, not the whole list.
Applicable when the problem has optimal substructure (larger results depend on smaller ones in a fixed way).`
      }
    ]
  },
  {
    id: 15,
    title: "Functional Programming",
    color: "#b91c1c",
    sections: [
      {
        heading: "Functional programming principles",
        body: `1. Programs organized around functions (not objects)
2. Pure functions: result determined only by inputs; no side effects
3. Immutable data: values are never modified, only new values created
4. First-class functions: functions are values; can be passed/returned
5. Higher-order functions: functions that operate on other functions

Benefits: clarity (independent reasoning), testability, parallelizability.
Python supports functional style alongside OOP — use it when it fits.`
      },
      {
        heading: "Lambda expressions",
        body: `lambda parameters: expression
→ creates an anonymous function (no name, body must be a single expression)

lambda n: n * n          # squares its argument
lambda a, b: a + b       # adds two arguments
lambda *values: list(reversed(values))  # reverses args

store = lambda n: n * n
store(3)  → 9

Limitations: no statements (no if/else as statements, no return, no loops).
Use def when the body needs more than one expression.`
      },
      {
        heading: "Higher-order functions",
        body: `Functions that accept or return other functions.

map(f, iterable)       — (f(x) for x in iterable)
filter(f, iterable)    — (x for x in iterable if f(x))
functools.reduce(f, iterable, initial?)
  — reduces sequence to a single value by repeatedly applying f
  — reduce(lambda a,b: a+b, [1,2,3,4]) → 10

Writing your own:
  def transform_all(f, values):
      return (f(value) for value in values)  # generator!

  def negate(f):
      return lambda n: not f(n)

  def compose(f, g):
      return lambda n: f(g(n))`
      },
      {
        heading: "Partial application",
        body: `Partially call a function now, complete the call later:

import functools

multiply_by_three = functools.partial(multiply, 3)
multiply_by_three(8)  → 24   (calls multiply(3, 8))

print_boo = functools.partial(print, 'Boo', 'is', sep='-')
print_boo('happy')  → 'Boo-is-happy'

functools.partial returns a functools.partial object (callable, not a function per se).`
      },
      {
        heading: "operator module and callable objects",
        body: `operator module: functions mirroring Python operators.
  operator.add(a, b)    # same as a + b
  operator.mul(a, b)    # same as a * b
  operator.truth(x)     # bool(x)

Callable objects: any object with __call__ is callable.
  class Square:
      def __call__(self, n): return n * n
  s = Square()
  s(3)  → 9     # calls s.__call__(3)

Even functions have __call__:
  square.__call__(3)  → 9`
      }
    ]
  },
  {
    id: 16,
    title: "Decorators",
    color: "#0f766e",
    sections: [
      {
        heading: "What is a decorator?",
        body: `A decorator is a function that accepts a function and returns a function.

@decorator
def square(n): return n*n
# equivalent to:
def square(n): return n*n
square = decorator(square)

The decorator runs AT DEFINITION TIME (not at call time). It transforms the function once; the result replaces the original.`
      },
      {
        heading: "Writing a simple decorator",
        body: `def with_greeting(func):
    def greet_and_execute(*args, **kwargs):   # *args/**kwargs = any signature
        print('Hello!')
        return func(*args, **kwargs)          # call original
    return greet_and_execute

@with_greeting
def square(n): return n*n

square(3)  → prints 'Hello!' then returns 9

Always use *args, **kwargs in the inner function to handle any function signature.`
      },
      {
        heading: "Multiple decorators and stacking",
        body: `@decorator_a
@decorator_b
def func(): ...
# equivalent to: func = decorator_a(decorator_b(func))
# Applied bottom-up; outer decorator wraps inner.`
      },
      {
        heading: "Decorators with arguments",
        body: `@retry_on_failure(3)  — needs three nested functions:

def retry_on_failure(attempts):       # 1. accepts config args
    def decorate(func):               # 2. accepts the function
        def run(*args, **kwargs):     # 3. actually runs it
            for _ in range(attempts-1):
                try: return func(*args, **kwargs)
                except Exception: pass
            return func(*args, **kwargs)  # last attempt propagates
        return run
    return decorate

retry_on_failure(3)(read_int) — two calls: first gets the config, second applies it.`
      },
      {
        heading: "Class-based decorators",
        body: `A class with __init__(func) and __call__(*args, **kwargs) can be a decorator.
Benefit: can store state (e.g., call counts), have additional methods.

class WithCallsCounted:
    def __init__(self, func):
        self._func = func
        self._count = 0
    def __call__(self, *args, **kwargs):
        self._count += 1
        return self._func(*args, **kwargs)
    def count(self): return self._count

@WithCallsCounted
def square(n): return n*n
square(3)  → 9
square.count()  → 1`
      },
      {
        heading: "Standard library decorators",
        body: `@functools.cache — memoizes a function (caches all results forever).
@functools.lru_cache — like cache but with a max size (evicts least-recently used).
@functools.total_ordering — given __eq__ and __lt__, auto-generates <=, >, >=.
@property — turns a method into an attribute-like property getter.
@staticmethod, @classmethod — covered in Classes section.
@dataclasses.dataclass — covered in Class Design section.

Decorators can also be applied to classes:
  @fields(('name','age')) class Person: pass
  The decorator transforms the class just like it would a function.`
      }
    ]
  },
  {
    id: 17,
    title: "Class Design",
    color: "#7c2d12",
    sections: [
      {
        heading: "Design questions",
        body: `1. What do we want to be able to say?
   → What methods, operators, attributes should exist? What should they be called?
2. What do we want to prevent ourselves from saying?
   → What operations should be disallowed? What invariants must hold?

Good designs make correct usage easy and incorrect usage hard (or impossible).`
      },
      {
        heading: "namedtuple",
        body: `from collections import namedtuple
Person = namedtuple('Person', ['name', 'birthdate'])

Provides automatically:
- Constructor: Person('Boo', date(2005, 11, 1))
- Immutable attributes: p.name, p.birthdate (can't assign)
- Equality: p1 == p2 (compares all fields)
- Hashing: hash(p)
- Representation: Person(name='Boo', birthdate=...)

Limitation: can't validate arguments; adding methods is awkward.`
      },
      {
        heading: "Properties",
        body: `@property turns a method into a readable attribute.
Adding @name.setter allows assignment. No setter = read-only (AttributeError on assignment).

class MutablePositiveThing:
    def __init__(self, value): self.value = value  # triggers setter!
    @property
    def value(self): return self._value
    @value.setter
    def value(self, new_value):
        if new_value <= 0: raise ValueError('must be positive')
        self._value = new_value

Properties are descriptors — they implement __get__, __set__, __delete__.`
      },
      {
        heading: "Dataclasses",
        body: `from dataclasses import dataclass, field
from datetime import date

@dataclass(frozen=True)   # frozen=True → immutable + hashable
class Person:
    name: str
    birthdate: date

    def __post_init__(self):   # validation hook
        if not isinstance(self.name, str):
            raise ValueError(f'name must be str')
        if not self.name:
            raise ValueError('name cannot be empty')
        if not isinstance(self.birthdate, date):
            raise ValueError('birthdate must be a date')

    def age(self, as_of):
        delta = as_of - self.birthdate
        return delta.days // 365

Dataclasses auto-generate __init__, __repr__, __eq__ (and __hash__ when frozen=True).
Use __post_init__ for validation.`
      },
      {
        heading: "Properties vs dataclasses",
        body: `Properties:
  + Fine-grained control over each attribute access/mutation
  + Can validate on every assignment (not just at construction)
  + Good for mutable classes where values can change

Dataclasses:
  + Much less boilerplate
  + Auto-generated __init__, __repr__, __eq__, __hash__
  + frozen=True provides immutability
  - No mechanism to validate on reassignment (only __post_init__)
  - Best for "dumb data containers" with maybe a few methods`
      }
    ]
  },
  {
    id: 18,
    title: "Abstract Base Classes",
    color: "#1e3a5f",
    sections: [
      {
        heading: "Duck typing vs goose typing",
        body: `Duck typing (implicit): objects are interchangeable if they have the right methods. No declaration needed. Failure surfaces when the wrong method is called.

Goose typing (explicit): verify that an object conforms to a protocol before depending on it. Uses isinstance with abstract base classes.

isinstance(obj, collections.abc.Sized)  # True if has __len__
isinstance(13, numbers.Number)          # True — integers are numbers

Python supports both. Choose based on how critical early failure detection is.`
      },
      {
        heading: "What ABCs provide",
        body: `1. A name for the protocol (e.g., "Sized", "Iterable", "Hashable")
2. Enforcement: attempting to instantiate a class that inherits from an ABC but doesn't implement its abstract methods raises TypeError immediately
3. isinstance checks: isinstance(obj, ABC) works even for classes that don't inherit from the ABC but implement its methods (structural subtyping)
4. Registration: ABC.register(SomeClass) makes SomeClass appear to implement the protocol to isinstance without inheritance`
      },
      {
        heading: "Using existing ABCs",
        body: `import collections.abc

class MySized(collections.abc.Sized):
    def __len__(self): return 42    # required!

MySized()  → works fine

class BrokenSized(collections.abc.Sized):
    pass   # forgot __len__

BrokenSized()  → TypeError: Can't instantiate abstract class BrokenSized
                 with abstract method __len__

Common ABCs: Sized, Iterable, Iterator, Sequence, Mapping, Set, Callable
From numbers: Number, Complex, Real, Rational, Integral`
      },
      {
        heading: "Writing your own ABCs",
        body: `import abc

class StringCleaner(abc.ABC):
    @abc.abstractmethod
    def clean(self, value: str) -> str:
        raise NotImplementedError

class NonLetterRemover(StringCleaner):
    def clean(self, value):
        if not isinstance(value, str):
            raise TypeError('value must be a str')
        return ''.join(c for c in value if c.isalpha())

# Abstract properties:
class HasName(abc.ABC):
    @property
    @abc.abstractmethod
    def name(self): raise NotImplementedError

# Registration (for pre-existing classes):
StringCleaner.register(SomeExistingClass)
isinstance(SomeExistingClass(), StringCleaner)  → True`
      }
    ]
  }
];

export default function ICS33Notes() {
  const [active, setActive] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = search.trim()
    ? topics.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.sections.some(s =>
          s.heading.toLowerCase().includes(search.toLowerCase()) ||
          s.body.toLowerCase().includes(search.toLowerCase())
        )
      )
    : topics;

  const topic = active !== null ? topics.find(t => t.id === active) : null;

  return (
    <div style={{ fontFamily: "'Georgia', serif", maxWidth: 900, margin: "0 auto", padding: "24px 20px", color: "#1a1a1a" }}>
      <div style={{ borderBottom: "3px solid #1a1a1a", paddingBottom: 16, marginBottom: 28 }}>
        <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#555", marginBottom: 4 }}>ICS 33 · Spring 2026</div>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>Comprehensive Course Notes</h1>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#555", fontFamily: "monospace" }}>18 topics · Python internals, design patterns, and analysis</p>
      </div>

      {!topic && (
        <div style={{ marginBottom: 20 }}>
          <input
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", boxSizing: "border-box", padding: "10px 14px",
              fontSize: 14, border: "1.5px solid #ccc", borderRadius: 6,
              fontFamily: "inherit", outline: "none"
            }}
          />
        </div>
      )}

      {!topic ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
          {filtered.map(t => (
            <button
              key={t.id}
              onClick={() => { setActive(t.id); setSearch(""); }}
              style={{
                background: "#fff", border: `2px solid ${t.color}`,
                borderRadius: 8, padding: "16px 18px", textAlign: "left",
                cursor: "pointer", transition: "all 0.15s",
                boxShadow: "0 1px 4px rgba(0,0,0,0.07)"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = t.color; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#1a1a1a"; }}
            >
              <div style={{ fontSize: 11, fontFamily: "monospace", marginBottom: 4, opacity: 0.6 }}>Topic {t.id}</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{t.title}</div>
              <div style={{ fontSize: 12, marginTop: 6, opacity: 0.7 }}>{t.sections.length} sections</div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#888", padding: 40, fontSize: 15 }}>
              No topics match "{search}"
            </div>
          )}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setActive(null)}
            style={{
              background: "none", border: "1.5px solid #ccc", borderRadius: 6,
              padding: "6px 14px", cursor: "pointer", fontSize: 13,
              marginBottom: 20, fontFamily: "inherit", color: "#555"
            }}
          >
            ← All Topics
          </button>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {topics.map(t => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                style={{
                  background: t.id === topic.id ? t.color : "#f3f4f6",
                  color: t.id === topic.id ? "#fff" : "#444",
                  border: "none", borderRadius: 5, padding: "4px 10px",
                  fontSize: 12, cursor: "pointer", fontFamily: "monospace",
                  fontWeight: t.id === topic.id ? 700 : 400
                }}
              >
                {t.id}. {t.title}
              </button>
            ))}
          </div>

          <div style={{ borderLeft: `4px solid ${topic.color}`, paddingLeft: 20, marginBottom: 28 }}>
            <div style={{ fontSize: 11, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>Topic {topic.id}</div>
            <h2 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>{topic.title}</h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {topic.sections.map((sec, i) => (
              <Section key={i} section={sec} color={topic.color} />
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 36, paddingTop: 20, borderTop: "1px solid #e5e7eb" }}>
            {topic.id > 1 ? (
              <button onClick={() => setActive(topic.id - 1)} style={navBtnStyle}>
                ← {topics[topic.id - 2].title}
              </button>
            ) : <span />}
            {topic.id < topics.length ? (
              <button onClick={() => setActive(topic.id + 1)} style={navBtnStyle}>
                {topics[topic.id].title} →
              </button>
            ) : <span />}
          </div>
        </div>
      )}
    </div>
  );
}

const navBtnStyle = {
  background: "#f3f4f6", border: "1.5px solid #d1d5db", borderRadius: 6,
  padding: "8px 16px", cursor: "pointer", fontSize: 13,
  fontFamily: "inherit", color: "#374151"
};

function Section({ section, color }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: "100%", background: "#f9fafb", border: "none",
          padding: "12px 16px", textAlign: "left", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 10, fontFamily: "inherit"
        }}
      >
        <span style={{
          display: "inline-block", width: 8, height: 8, borderRadius: "50%",
          background: color, flexShrink: 0
        }} />
        <span style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>{section.heading}</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#9ca3af" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div style={{ padding: "14px 16px", borderTop: "1px solid #e5e7eb" }}>
          <pre style={{
            margin: 0, fontFamily: "monospace", fontSize: 13,
            whiteSpace: "pre-wrap", lineHeight: 1.75, color: "#1a1a1a",
            background: "none"
          }}>{section.body}</pre>
        </div>
      )}
    </div>
  );
}
