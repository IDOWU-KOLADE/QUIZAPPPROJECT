export const pythonQuestions = [
    {
        question: "What is the output of bool([]) in Python?",
        answers: ["True", "False", "None", "Error"],
        correct: "False"
    },
    {
        question: "What does the 'is' operator check?",
        answers: ["Value equality", "Type equality", "Identity — same object in memory", "String equality"],
        correct: "Identity — same object in memory"
    },
    {
        question: "What is the result of 3 * 'ab' in Python?",
        answers: ["Error", "ababab", "3ab", "ab3"],
        correct: "ababab"
    },
    {
        question: "What does // do in Python?",
        answers: ["Divides and returns a float", "Floor division — rounds down to nearest integer", "Comments a line", "Modulo operation"],
        correct: "Floor division — rounds down to nearest integer"
    },
    {
        question: "What is the output of type(1/2) in Python 3?",
        answers: ["int", "float", "fraction", "double"],
        correct: "float"
    },
    {
        question: "What will print(0.1 + 0.2 == 0.3) output?",
        answers: ["True", "False", "None", "Error"],
        correct: "False"
    },
    {
        question: "What is a Python list comprehension?",
        answers: ["A way to understand lists", "A concise way to create lists using a single expression", "A type of loop", "A built-in function"],
        correct: "A concise way to create lists using a single expression"
    },
    {
        question: "What does the 'pass' statement do?",
        answers: ["Skips a loop iteration", "Exits a function", "Acts as a placeholder doing nothing", "Passes a value to a function"],
        correct: "Acts as a placeholder doing nothing"
    },
    {
        question: "What is the difference between a list and a tuple?",
        answers: ["Lists are faster", "Tuples are mutable, lists are not", "Lists are mutable, tuples are immutable", "They are identical"],
        correct: "Lists are mutable, tuples are immutable"
    },
    {
        question: "What does len() return for an empty dictionary?",
        answers: ["None", "1", "0", "Error"],
        correct: "0"
    },
    {
        question: "What is the output of print(type(None))?",
        answers: ["None", "null", "<class 'NoneType'>", "<class 'null'>"],
        correct: "<class 'NoneType'>"
    },
    {
        question: "What does the 'continue' statement do in a loop?",
        answers: ["Exits the loop", "Skips the rest of the current iteration and moves to the next", "Pauses the loop", "Restarts the loop"],
        correct: "Skips the rest of the current iteration and moves to the next"
    },
    {
        question: "What is a Python decorator?",
        answers: ["A design pattern tool", "A function that wraps another function to modify its behavior", "A type of class", "A comment style"],
        correct: "A function that wraps another function to modify its behavior"
    },
    {
        question: "What does *args allow in a function?",
        answers: ["Only one argument", "A fixed number of arguments", "A variable number of positional arguments", "Only keyword arguments"],
        correct: "A variable number of positional arguments"
    },
    {
        question: "What does **kwargs allow in a function?",
        answers: ["Double the arguments", "A variable number of keyword arguments", "Only two keyword arguments", "Positional arguments only"],
        correct: "A variable number of keyword arguments"
    },
    {
        question: "What is the output of print(10 % 3)?",
        answers: ["3", "1", "0", "3.33"],
        correct: "1"
    },
    {
        question: "What does the enumerate() function return?",
        answers: ["A list of numbers", "An object yielding index and value pairs", "A sorted list", "A dictionary"],
        correct: "An object yielding index and value pairs"
    },
    {
        question: "What is a lambda function?",
        answers: ["A named function", "A class method", "An anonymous function defined in one line", "A recursive function"],
        correct: "An anonymous function defined in one line"
    },
    {
        question: "What does the zip() function do?",
        answers: ["Compresses files", "Combines multiple iterables element by element", "Sorts two lists together", "Merges two dictionaries"],
        correct: "Combines multiple iterables element by element"
    },
    {
        question: "What is the output of bool('False') in Python?",
        answers: ["False", "True", "None", "Error"],
        correct: "True"
    },
    {
        question: "What does list.append() do?",
        answers: ["Adds an element to the beginning", "Adds an element to the end", "Inserts at a specific index", "Merges two lists"],
        correct: "Adds an element to the end"
    },
    {
        question: "What is the output of print(2 ** 3)?",
        answers: ["6", "8", "9", "23"],
        correct: "8"
    },
    {
        question: "What does the 'global' keyword do inside a function?",
        answers: ["Creates a new global variable", "Declares that a variable refers to the global scope", "Deletes a global variable", "Hides a global variable"],
        correct: "Declares that a variable refers to the global scope"
    },
    {
        question: "What is the output of print('hello'[-1])?",
        answers: ["h", "e", "o", "Error"],
        correct: "o"
    },
    {
        question: "What does the 'in' keyword check in Python?",
        answers: ["Variable assignment", "Membership — if a value exists in a sequence", "Type checking", "Import status"],
        correct: "Membership — if a value exists in a sequence"
    },
    {
        question: "What is a Python generator?",
        answers: ["A function that generates random numbers", "A function that yields values lazily one at a time", "A type of list", "A class constructor"],
        correct: "A function that yields values lazily one at a time"
    },
    {
        question: "What is the difference between deep copy and shallow copy?",
        answers: ["They are the same", "Shallow copy copies references, deep copy copies all nested objects", "Deep copy is slower always", "Shallow copy doesn't work on lists"],
        correct: "Shallow copy copies references, deep copy copies all nested objects"
    },
    {
        question: "What does range(5) produce?",
        answers: ["[1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[0, 1, 2, 3, 4, 5]", "A list of 5 zeros"],
        correct: "[0, 1, 2, 3, 4]"
    },
    {
        question: "What is the output of print(list(range(2, 10, 3)))?",
        answers: ["[2, 5, 8]", "[2, 4, 6, 8]", "[2, 3, 6, 9]", "[2, 5, 8, 11]"],
        correct: "[2, 5, 8]"
    },
    {
        question: "What does try/except do in Python?",
        answers: ["Speeds up code", "Handles exceptions to prevent crashes", "Tests functions", "Debugs code automatically"],
        correct: "Handles exceptions to prevent crashes"
    },
    {
        question: "What is the output of print(type([]))?",
        answers: ["<class 'array'>", "<class 'list'>", "<class 'tuple'>", "<class 'dict'>"],
        correct: "<class 'list'>"
    },
    {
        question: "What does the sorted() function return?",
        answers: ["The original list sorted in place", "A new sorted list", "A sorted tuple", "A sorted dictionary"],
        correct: "A new sorted list"
    },
    {
        question: "What does list.sort() return?",
        answers: ["A new sorted list", "The sorted list", "None", "The original list"],
        correct: "None"
    },
    {
        question: "What is a Python dictionary?",
        answers: ["An ordered list", "An unordered collection of key-value pairs", "A type of set", "An immutable sequence"],
        correct: "An unordered collection of key-value pairs"
    },
    {
        question: "What does dict.get() return if the key doesn't exist?",
        answers: ["An error", "0", "None by default", "False"],
        correct: "None by default"
    },
    {
        question: "What is the output of print('Python'[1:4])?",
        answers: ["Pyt", "yth", "ytho", "ython"],
        correct: "yth"
    },
    {
        question: "What does the 'finally' block do in Python?",
        answers: ["Runs only if no exception occurs", "Runs only if an exception occurs", "Always runs regardless of exceptions", "Catches specific exceptions"],
        correct: "Always runs regardless of exceptions"
    },
    {
        question: "What is the output of print(not True)?",
        answers: ["True", "False", "None", "Error"],
        correct: "False"
    },
    {
        question: "What does the map() function do in Python?",
        answers: ["Creates a dictionary", "Applies a function to every item in an iterable", "Maps keys to values", "Sorts an iterable"],
        correct: "Applies a function to every item in an iterable"
    },
    {
        question: "What does the filter() function return?",
        answers: ["A list of all elements", "An iterator of elements that pass a test function", "A filtered dictionary", "A boolean"],
        correct: "An iterator of elements that pass a test function"
    },
    {
        question: "What is the output of print(5 == 5.0)?",
        answers: ["False", "True", "Error", "None"],
        correct: "True"
    },
    {
        question: "What does __init__ do in a Python class?",
        answers: ["Deletes the object", "Initializes a new object instance", "Imports a module", "Defines a static method"],
        correct: "Initializes a new object instance"
    },
    {
        question: "What is self in a Python class method?",
        answers: ["A keyword like 'this' in JS", "A reference to the current instance of the class", "A global variable", "A built-in function"],
        correct: "A reference to the current instance of the class"
    },
    {
        question: "What does the 'raise' keyword do?",
        answers: ["Increases a variable", "Manually triggers an exception", "Raises a class", "Prints an error message"],
        correct: "Manually triggers an exception"
    },
    {
        question: "What is a Python set?",
        answers: ["An ordered list of unique items", "An unordered collection of unique items", "A frozen list", "A dictionary without values"],
        correct: "An unordered collection of unique items"
    },
    {
        question: "What does frozenset() create?",
        answers: ["A frozen list", "An immutable version of a set", "A set of frozen values", "A deeply copied set"],
        correct: "An immutable version of a set"
    },
    {
        question: "What is the output of print(1 == True)?",
        answers: ["False", "True", "Error", "None"],
        correct: "True"
    },
    {
        question: "What is the output of print(0 == False)?",
        answers: ["False", "True", "None", "Error"],
        correct: "True"
    },
    {
        question: "What does the 'nonlocal' keyword do?",
        answers: ["Creates a global variable", "Declares a variable refers to the nearest enclosing scope", "Deletes a local variable", "Makes a variable immutable"],
        correct: "Declares a variable refers to the nearest enclosing scope"
    },
    {
        question: "What does str.strip() do?",
        answers: ["Removes all spaces inside a string", "Removes leading and trailing whitespace", "Splits the string", "Converts to lowercase"],
        correct: "Removes leading and trailing whitespace"
    },
    {
        question: "What is the output of print(len('hello world'))?",
        answers: ["10", "11", "9", "12"],
        correct: "11"
    },
    {
        question: "What does the 'yield' keyword do?",
        answers: ["Returns a value and ends the function", "Pauses the function and returns a value, resuming later", "Raises an exception", "Skips an iteration"],
        correct: "Pauses the function and returns a value, resuming later"
    },
    {
        question: "What is duck typing in Python?",
        answers: ["A design pattern", "If it walks like a duck and quacks like a duck it's a duck — type is determined by behavior not class", "A type checking method", "A debugging technique"],
        correct: "If it walks like a duck and quacks like a duck it's a duck — type is determined by behavior not class"
    },
    {
        question: "What does the @property decorator do?",
        answers: ["Creates a class property", "Allows a method to be accessed like an attribute", "Makes a method static", "Deletes a property"],
        correct: "Allows a method to be accessed like an attribute"
    },
    {
        question: "What is the output of print([1,2,3] + [4,5,6])?",
        answers: ["[5,7,9]", "[1,2,3,4,5,6]", "Error", "[1,2,3][4,5,6]"],
        correct: "[1,2,3,4,5,6]"
    },
    {
        question: "What does 'import *' do?",
        answers: ["Imports only the main function", "Imports all public names from a module", "Imports nothing", "Creates a wildcard variable"],
        correct: "Imports all public names from a module"
    },
    {
        question: "What is the output of print(divmod(10, 3))?",
        answers: ["3", "(3, 1)", "[3, 1]", "3.33"],
        correct: "(3, 1)"
    },
    {
        question: "What does the any() function return?",
        answers: ["A random element", "True if at least one element is truthy", "All truthy elements", "The count of truthy elements"],
        correct: "True if at least one element is truthy"
    },
    {
        question: "What does the all() function return?",
        answers: ["All elements", "True only if all elements are truthy", "The sum of all elements", "A filtered list"],
        correct: "True only if all elements are truthy"
    },
    {
        question: "What is the output of print(round(2.5))?",
        answers: ["2", "3", "2.5", "Error"],
        correct: "2"
    },
    {
        question: "What does str.split() return by default?",
        answers: ["A tuple of characters", "A list split by whitespace", "A list of each character", "A generator"],
        correct: "A list split by whitespace"
    },
    {
        question: "What is the output of print('abc' * 0)?",
        answers: ["abc", "0", "None", "''"],
        correct: "''"
    },
    {
        question: "What does dict.items() return?",
        answers: ["A list of keys", "A list of values", "A view of key-value pairs", "A set of items"],
        correct: "A view of key-value pairs"
    },
    {
        question: "What is the difference between remove() and pop() on a list?",
        answers: ["They are the same", "remove() deletes by value, pop() deletes by index", "pop() deletes by value, remove() by index", "remove() returns the deleted item"],
        correct: "remove() deletes by value, pop() deletes by index"
    },
    {
        question: "What does the id() function return?",
        answers: ["The index of a variable", "The unique memory address of an object", "The type of an object", "The size of an object"],
        correct: "The unique memory address of an object"
    },
    {
        question: "What is string interning in Python?",
        answers: ["Storing strings in a database", "Reusing the same memory address for identical string literals", "Converting strings to bytes", "Encrypting strings"],
        correct: "Reusing the same memory address for identical string literals"
    },
    {
        question: "What is the output of print(bool(0.0))?",
        answers: ["True", "False", "None", "Error"],
        correct: "False"
    },
    {
        question: "What does the @staticmethod decorator do?",
        answers: ["Creates a method that can't be overridden", "Creates a method that belongs to the class not the instance", "Makes a method private", "Creates a class variable"],
        correct: "Creates a method that belongs to the class not the instance"
    },
    {
        question: "What does @classmethod receive as its first argument?",
        answers: ["self", "cls — a reference to the class", "Nothing", "The instance"],
        correct: "cls — a reference to the class"
    },
    {
        question: "What is the output of print(type(1j))?",
        answers: ["<class 'float'>", "<class 'int'>", "<class 'complex'>", "<class 'imaginary'>"],
        correct: "<class 'complex'>"
    },
    {
        question: "What does the walrus operator := do?",
        answers: ["Compares two values", "Assigns a value and returns it in the same expression", "Checks type equality", "Creates a new scope"],
        correct: "Assigns a value and returns it in the same expression"
    },
    {
        question: "What is the output of print([i**2 for i in range(4)])?",
        answers: ["[1, 4, 9, 16]", "[0, 1, 4, 9]", "[0, 2, 4, 6]", "[1, 2, 3, 4]"],
        correct: "[0, 1, 4, 9]"
    },
    {
        question: "What is a Python context manager?",
        answers: ["A memory manager", "An object that sets up and tears down resources automatically using with", "A thread manager", "A file manager class"],
        correct: "An object that sets up and tears down resources automatically using with"
    },
    {
        question: "What does __str__ define in a class?",
        answers: ["How the object is stored", "The string representation returned by str() and print()", "The object's name", "How to compare objects"],
        correct: "The string representation returned by str() and print()"
    },
    {
        question: "What does __repr__ define?",
        answers: ["The print format", "An official string representation useful for debugging", "The object's ID", "The class name"],
        correct: "An official string representation useful for debugging"
    },
    {
        question: "What is method resolution order (MRO) in Python?",
        answers: ["The order methods are defined", "The order Python searches classes for a method in inheritance", "The speed of method calls", "The order of decorators"],
        correct: "The order Python searches classes for a method in inheritance"
    },
    {
        question: "What does the super() function do?",
        answers: ["Makes a method faster", "Calls a method from the parent class", "Creates a superclass", "Overrides a parent method"],
        correct: "Calls a method from the parent class"
    },
    {
        question: "What is the output of print(abs(-7.5))?",
        answers: ["-7.5", "7", "7.5", "8"],
        correct: "7.5"
    },
    {
        question: "What does the 'with' statement ensure?",
        answers: ["Code runs faster", "Resources are properly acquired and released", "Variables are local", "Loops run correctly"],
        correct: "Resources are properly acquired and released"
    },
    {
        question: "What is the output of print(max([3, 1, 4, 1, 5, 9, 2]))?",
        answers: ["5", "4", "9", "3"],
        correct: "9"
    },
    {
        question: "What does the os module provide?",
        answers: ["Object-oriented features", "Interaction with the operating system", "Online services", "Output stream utilities"],
        correct: "Interaction with the operating system"
    },
    {
        question: "What is the GIL in Python?",
        answers: ["Global Import Library", "Global Interpreter Lock that allows only one thread to execute at a time", "Generic Input Layer", "Global Instance List"],
        correct: "Global Interpreter Lock that allows only one thread to execute at a time"
    },
    {
        question: "What does the assert statement do?",
        answers: ["Prints a value", "Tests if a condition is true and raises AssertionError if not", "Creates an assertion class", "Assigns a value"],
        correct: "Tests if a condition is true and raises AssertionError if not"
    },
    {
        question: "What is the output of print(str(123))?",
        answers: ["123", "'123'", "Error", "int"],
        correct: "123"
    },
    {
        question: "What does the input() function always return?",
        answers: ["An integer", "A float", "A string", "Whatever type was entered"],
        correct: "A string"
    },
    {
        question: "What is the output of print(10 / 2)?",
        answers: ["5", "5.0", "int 5", "Error"],
        correct: "5.0"
    },
    {
        question: "What does list.extend() do differently than list.append()?",
        answers: ["They are the same", "extend() adds each element of an iterable, append() adds the whole object", "append() adds each element, extend() adds the whole object", "extend() only works with tuples"],
        correct: "extend() adds each element of an iterable, append() adds the whole object"
    },
    {
        question: "What is the output of print(type({}))?",
        answers: ["<class 'set'>", "<class 'list'>", "<class 'dict'>", "<class 'object'>"],
        correct: "<class 'dict'>"
    },
    {
        question: "What does the reversed() function return?",
        answers: ["A reversed list", "A reversed string", "An iterator that goes through a sequence in reverse", "None"],
        correct: "An iterator that goes through a sequence in reverse"
    },
    {
        question: "What is the output of print(int(True))?",
        answers: ["True", "Error", "0", "1"],
        correct: "1"
    },
    {
        question: "What does the 'del' keyword do?",
        answers: ["Deletes a file", "Removes a variable or object reference", "Deactivates a function", "Deletes a class"],
        correct: "Removes a variable or object reference"
    },
    {
        question: "What is a Python namespace?",
        answers: ["A naming convention", "A container that maps names to objects", "A type of module", "A class attribute"],
        correct: "A container that maps names to objects"
    },
    {
        question: "What is the output of print(chr(65))?",
        answers: ["65", "A", "a", "Error"],
        correct: "A"
    },
    {
        question: "What does ord() do?",
        answers: ["Orders a list", "Returns the Unicode code point of a character", "Converts to ordinal number", "Sorts a string"],
        correct: "Returns the Unicode code point of a character"
    },
    {
        question: "What is the output of print(ord('A'))?",
        answers: ["A", "1", "65", "97"],
        correct: "65"
    },
    {
        question: "What is the difference between is and == in Python?",
        answers: ["They are identical", "== checks value equality, is checks identity (same object)", "is checks value, == checks identity", "is is faster than =="],
        correct: "== checks value equality, is checks identity (same object)"
    }
]