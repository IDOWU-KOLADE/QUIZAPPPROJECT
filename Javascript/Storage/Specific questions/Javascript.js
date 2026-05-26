export const javascriptQuestions = [
    {
        question: "What will typeof null return?",
        answers: ["null", "undefined", "object", "string"],
        correct: "object"
    },
    {
        question: "What is the output of 0.1 + 0.2 === 0.3?",
        answers: ["true", "false", "undefined", "NaN"],
        correct: "false"
    },
    {
        question: "Which of these is NOT a falsy value in JavaScript?",
        answers: ["0", '""', "[]", "null"],
        correct: "[]"
    },
    {
        question: "What does '===' check that '==' does not?",
        answers: ["Value", "Type", "Both value and type", "Neither"],
        correct: "Type"
    },
    {
        question: "What will console.log(typeof NaN) output?",
        answers: ["NaN", "undefined", "number", "boolean"],
        correct: "number"
    },
    {
        question: "What is the result of 2 + '2' in JavaScript?",
        answers: ["4", "22", "NaN", "undefined"],
        correct: "22"
    },
    {
        question: "Which method removes the last element of an array?",
        answers: ["shift()", "pop()", "splice()", "slice()"],
        correct: "pop()"
    },
    {
        question: "What does 'use strict' do?",
        answers: ["Speeds up code", "Enables strict mode to catch silent errors", "Disables console", "Locks variables"],
        correct: "Enables strict mode to catch silent errors"
    },
    {
        question: "What is the output of Boolean('')?",
        answers: ["true", "false", "undefined", "null"],
        correct: "false"
    },
    {
        question: "Which keyword declares a block-scoped variable?",
        answers: ["var", "let", "both var and let", "function"],
        correct: "let"
    },
    {
        question: "What will console.log(1 < 2 < 3) output?",
        answers: ["false", "true", "NaN", "undefined"],
        correct: "true"
    },
    {
        question: "What will console.log(3 > 2 > 1) output?",
        answers: ["true", "false", "NaN", "undefined"],
        correct: "false"
    },
    {
        question: "What does the spread operator (...) do?",
        answers: ["Deletes array items", "Expands iterables into individual elements", "Merges functions", "Creates a loop"],
        correct: "Expands iterables into individual elements"
    },
    {
        question: "What is a closure in JavaScript?",
        answers: ["A way to close the browser", "A function that remembers its outer scope", "A method to end loops", "A type of error"],
        correct: "A function that remembers its outer scope"
    },
    {
        question: "What will typeof undefined return?",
        answers: ["null", "object", "undefined", "string"],
        correct: "undefined"
    },
    {
        question: "Which array method creates a new array with filtered elements?",
        answers: ["map()", "reduce()", "filter()", "find()"],
        correct: "filter()"
    },
    {
        question: "What is the result of [] + []?",
        answers: ["[]", "0", '""', "null"],
        correct: '""'
    },
    {
        question: "What is the result of [] + {}?",
        answers: ["[object Object]", "undefined", "null", "NaN"],
        correct: "[object Object]"
    },
    {
        question: "Which method converts a JSON string to a JavaScript object?",
        answers: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.decode()"],
        correct: "JSON.parse()"
    },
    {
        question: "What does the 'this' keyword refer to inside an arrow function?",
        answers: ["The arrow function itself", "The global object always", "The enclosing lexical context", "undefined"],
        correct: "The enclosing lexical context"
    },
    {
        question: "What will console.log(0 == false) output?",
        answers: ["false", "true", "undefined", "NaN"],
        correct: "true"
    },
    {
        question: "What will console.log(0 === false) output?",
        answers: ["true", "false", "undefined", "NaN"],
        correct: "false"
    },
    {
        question: "Which method adds an element to the beginning of an array?",
        answers: ["push()", "pop()", "unshift()", "shift()"],
        correct: "unshift()"
    },
    {
        question: "What is hoisting in JavaScript?",
        answers: ["Moving code to a server", "Declarations being moved to the top of their scope", "A type of loop", "An error handling method"],
        correct: "Declarations being moved to the top of their scope"
    },
    {
        question: "What will var x declared inside a function be accessible from?",
        answers: ["Anywhere in the file", "Only inside that function", "Only inside blocks", "Globally always"],
        correct: "Only inside that function"
    },
    {
        question: "What does NaN === NaN return?",
        answers: ["true", "false", "undefined", "NaN"],
        correct: "false"
    },
    {
        question: "Which method checks if a value is NaN reliably?",
        answers: ["typeof()", "isNaN()", "Number.isNaN()", "checkNaN()"],
        correct: "Number.isNaN()"
    },
    {
        question: "What is the output of console.log(typeof function(){})?",
        answers: ["object", "function", "undefined", "method"],
        correct: "function"
    },
    {
        question: "What does the Array.isArray() method do?",
        answers: ["Converts a string to array", "Checks if a value is an array", "Creates a new array", "Sorts an array"],
        correct: "Checks if a value is an array"
    },
    {
        question: "What is the difference between null and undefined?",
        answers: ["They are identical", "null is intentional absence, undefined means not assigned", "undefined is intentional, null is not assigned", "Only their types differ"],
        correct: "null is intentional absence, undefined means not assigned"
    },
    {
        question: "What will console.log(+'3') output?",
        answers: ["'3'", "3", "NaN", "undefined"],
        correct: "3"
    },
    {
        question: "What does the map() method return?",
        answers: ["The original array modified", "A new array with transformed elements", "A single value", "An object"],
        correct: "A new array with transformed elements"
    },
    {
        question: "What is event bubbling?",
        answers: ["An event firing only on the target", "An event propagating from child to parent", "An event propagating from parent to child", "A type of animation"],
        correct: "An event propagating from child to parent"
    },
    {
        question: "Which method stops event bubbling?",
        answers: ["preventDefault()", "stopPropagation()", "stopBubbling()", "cancelEvent()"],
        correct: "stopPropagation()"
    },
    {
        question: "What is a Promise in JavaScript?",
        answers: ["A guaranteed function return", "An object representing eventual completion or failure of async work", "A type of loop", "A synchronous operation"],
        correct: "An object representing eventual completion or failure of async work"
    },
    {
        question: "What does async/await do?",
        answers: ["Makes code run faster", "Makes asynchronous code look synchronous", "Blocks the main thread", "Replaces callbacks entirely"],
        correct: "Makes asynchronous code look synchronous"
    },
    {
        question: "What will console.log(!!0) output?",
        answers: ["0", "1", "true", "false"],
        correct: "false"
    },
    {
        question: "What will console.log(!!'hello') output?",
        answers: ["false", "true", "hello", "undefined"],
        correct: "true"
    },
    {
        question: "What does Object.keys() return?",
        answers: ["An array of an object's values", "An array of an object's property names", "A copy of the object", "The number of properties"],
        correct: "An array of an object's property names"
    },
    {
        question: "What is the purpose of the reduce() method?",
        answers: ["Removes array elements", "Reduces array size by half", "Accumulates array elements into a single value", "Filters an array"],
        correct: "Accumulates array elements into a single value"
    },
    {
        question: "What will console.log(typeof []) output?",
        answers: ["array", "object", "undefined", "list"],
        correct: "object"
    },
    {
        question: "What is the event loop in JavaScript?",
        answers: ["A type of for loop", "A mechanism that handles async operations using a queue", "A way to loop through events", "A DOM event listener"],
        correct: "A mechanism that handles async operations using a queue"
    },
    {
        question: "Which statement about const is true?",
        answers: ["const values can never change", "const prevents reassignment but not mutation", "const is function scoped", "const is the same as var"],
        correct: "const prevents reassignment but not mutation"
    },
    {
        question: "What does Array.prototype.slice() do to the original array?",
        answers: ["Modifies it", "Deletes elements from it", "Does not modify it", "Reverses it"],
        correct: "Does not modify it"
    },
    {
        question: "What is a pure function?",
        answers: ["A function with no parameters", "A function that returns the same output for the same input with no side effects", "A function inside a class", "An arrow function"],
        correct: "A function that returns the same output for the same input with no side effects"
    },
    {
        question: "What does the optional chaining operator (?.) do?",
        answers: ["Creates optional parameters", "Safely accesses nested properties without throwing errors", "Checks for null only", "Chains promises"],
        correct: "Safely accesses nested properties without throwing errors"
    },
    {
        question: "What will console.log(2 ** 10) output?",
        answers: ["20", "210", "1024", "512"],
        correct: "1024"
    },
    {
        question: "What does the nullish coalescing operator (??) return?",
        answers: ["The left side if it's falsy", "The right side if the left is null or undefined", "Always the right side", "The left side always"],
        correct: "The right side if the left is null or undefined"
    },
    {
        question: "What is the difference between call() and apply()?",
        answers: ["They are identical", "call() takes arguments individually, apply() takes an array", "apply() takes arguments individually, call() takes an array", "call() is for classes only"],
        correct: "call() takes arguments individually, apply() takes an array"
    },
    {
        question: "What does bind() return?",
        answers: ["The result of calling the function", "A new function with 'this' permanently set", "An object", "undefined"],
        correct: "A new function with 'this' permanently set"
    },
    {
        question: "What is the prototype chain?",
        answers: ["A chain of promises", "A linked sequence of objects JavaScript searches for properties", "A type of inheritance class", "A list of methods"],
        correct: "A linked sequence of objects JavaScript searches for properties"
    },
    {
        question: "What does Object.freeze() do?",
        answers: ["Deletes an object", "Prevents any modifications to an object", "Copies an object", "Converts object to array"],
        correct: "Prevents any modifications to an object"
    },
    {
        question: "What will console.log([] == false) output?",
        answers: ["false", "true", "undefined", "NaN"],
        correct: "true"
    },
    {
        question: "What is the temporal dead zone?",
        answers: ["A deleted variable", "The period where let/const variables exist but cannot be accessed before declaration", "A timeout function", "An undefined zone in memory"],
        correct: "The period where let/const variables exist but cannot be accessed before declaration"
    },
    {
        question: "What does the Symbol type represent?",
        answers: ["A special number", "A unique and immutable primitive value", "A type of string", "A boolean operator"],
        correct: "A unique and immutable primitive value"
    },
    {
        question: "What is destructuring in JavaScript?",
        answers: ["Deleting object properties", "Extracting values from arrays or objects into variables", "Breaking a function apart", "Removing array elements"],
        correct: "Extracting values from arrays or objects into variables"
    },
    {
        question: "What will console.log(1 + null) output?",
        answers: ["null", "NaN", "1", "undefined"],
        correct: "1"
    },
    {
        question: "What will console.log(1 + undefined) output?",
        answers: ["1", "null", "undefined", "NaN"],
        correct: "NaN"
    },
    {
        question: "What is a generator function?",
        answers: ["A function that generates random numbers", "A function that can pause and resume execution using yield", "A function that creates objects", "An async function"],
        correct: "A function that can pause and resume execution using yield"
    },
    {
        question: "What does the for...of loop iterate over?",
        answers: ["Object properties", "Iterable values like arrays and strings", "Only arrays", "Only objects"],
        correct: "Iterable values like arrays and strings"
    },
    {
        question: "What does the for...in loop iterate over?",
        answers: ["Array values", "Iterable values", "Enumerable properties of an object", "Only numbers"],
        correct: "Enumerable properties of an object"
    },
    {
        question: "What will console.log(typeof class{}) output?",
        answers: ["class", "object", "function", "undefined"],
        correct: "function"
    },
    {
        question: "What is a WeakMap?",
        answers: ["A map with fewer features", "A map that holds weak references to its keys allowing garbage collection", "A slower version of Map", "A map that only holds strings"],
        correct: "A map that holds weak references to its keys allowing garbage collection"
    },
    {
        question: "What does Promise.all() do?",
        answers: ["Runs promises one by one", "Resolves when all promises resolve or rejects if any rejects", "Ignores rejected promises", "Returns the first resolved promise"],
        correct: "Resolves when all promises resolve or rejects if any rejects"
    },
    {
        question: "What does Promise.race() return?",
        answers: ["All promise results", "The result of the fastest resolving or rejecting promise", "Only resolved promises", "The last promise result"],
        correct: "The result of the fastest resolving or rejecting promise"
    },
    {
        question: "What is memoization?",
        answers: ["Storing code in memory", "Caching function results to avoid repeated computation", "A memory leak pattern", "Saving data to localStorage"],
        correct: "Caching function results to avoid repeated computation"
    },
    {
        question: "What does Array.from() do?",
        answers: ["Copies an existing array", "Creates an array from an iterable or array-like object", "Converts array to string", "Merges two arrays"],
        correct: "Creates an array from an iterable or array-like object"
    },
    {
        question: "What is the difference between shallow copy and deep copy?",
        answers: ["They are the same", "Shallow copy copies references, deep copy copies all nested values", "Deep copy only copies one level", "Shallow copy copies everything"],
        correct: "Shallow copy copies references, deep copy copies all nested values"
    },
    {
        question: "What will console.log('' == false) output?",
        answers: ["false", "true", "undefined", "NaN"],
        correct: "true"
    },
    {
        question: "Which built-in method returns the index of an element in an array?",
        answers: ["findIndex()", "indexOf()", "search()", "locate()"],
        correct: "indexOf()"
    },
    {
        question: "What does the some() method return?",
        answers: ["Some elements of an array", "true if at least one element passes the test", "A new filtered array", "The number of passing elements"],
        correct: "true if at least one element passes the test"
    },
    {
        question: "What does the every() method return?",
        answers: ["Every element of the array", "true only if all elements pass the test", "A new array", "The last passing element"],
        correct: "true only if all elements pass the test"
    },
    {
        question: "What is an IIFE?",
        answers: ["A type of loop", "An Immediately Invoked Function Expression that runs as soon as it's defined", "An imported function", "An inline event listener"],
        correct: "An Immediately Invoked Function Expression that runs as soon as it's defined"
    },
    {
        question: "What does localStorage.setItem() store data as?",
        answers: ["Number", "Object", "String", "Boolean"],
        correct: "String"
    },
    {
        question: "What is the output of console.log(0.1 + 0.7)?",
        answers: ["0.8", "0.7999999999999999", "0.80000000001", "NaN"],
        correct: "0.7999999999999999"
    },
    {
        question: "Which method flattens a nested array by one level by default?",
        answers: ["flatten()", "flat()", "reduce()", "concat()"],
        correct: "flat()"
    },
    {
        question: "What does the 'in' operator check?",
        answers: ["If a value exists in an array", "If a property exists in an object or its prototype chain", "If a variable is defined", "If a string contains a substring"],
        correct: "If a property exists in an object or its prototype chain"
    },
    {
        question: "What will console.log(+'hello') output?",
        answers: ["hello", "0", "undefined", "NaN"],
        correct: "NaN"
    },
    {
        question: "What is tail call optimization?",
        answers: ["Optimizing the last line of code", "Reusing the current stack frame for recursive tail calls to save memory", "A loop optimization", "Removing unused functions"],
        correct: "Reusing the current stack frame for recursive tail calls to save memory"
    },
    {
        question: "What does Object.assign() do?",
        answers: ["Creates a deep copy", "Copies properties from source objects into a target object", "Freezes an object", "Converts object to array"],
        correct: "Copies properties from source objects into a target object"
    },
    {
        question: "What is the call stack?",
        answers: ["A list of all functions in a file", "A data structure tracking function calls currently being executed", "A type of array", "A promise queue"],
        correct: "A data structure tracking function calls currently being executed"
    },
    {
        question: "What does the delete operator do to an object property?",
        answers: ["Sets it to null", "Sets it to undefined", "Removes it entirely from the object", "Freezes it"],
        correct: "Removes it entirely from the object"
    },
    {
        question: "What will console.log(typeof undefined == typeof NULL) output?",
        answers: ["true", "false", "undefined", "ReferenceError"],
        correct: "false"
    },
    {
        question: "What is currying in JavaScript?",
        answers: ["A cooking-related function", "Transforming a function that takes multiple arguments into a sequence of functions each taking one argument", "Combining two functions", "A type of recursion"],
        correct: "Transforming a function that takes multiple arguments into a sequence of functions each taking one argument"
    },
    {
        question: "What does the toString() method do on a number with a parameter?",
        answers: ["Converts to string only", "Converts number to string in the given base/radix", "Rounds the number", "Returns the number type"],
        correct: "Converts number to string in the given base/radix"
    },
    {
        question: "What will console.log([] == ![]) output?",
        answers: ["false", "true", "undefined", "NaN"],
        correct: "true"
    },
    {
        question: "What is the difference between setTimeout and setInterval?",
        answers: ["They are the same", "setTimeout runs once after a delay, setInterval runs repeatedly", "setInterval runs once, setTimeout repeats", "Both run only once"],
        correct: "setTimeout runs once after a delay, setInterval runs repeatedly"
    },
    {
        question: "What does clearTimeout() do?",
        answers: ["Clears all timeouts", "Cancels a specific pending setTimeout", "Resets the timer to zero", "Pauses execution"],
        correct: "Cancels a specific pending setTimeout"
    },
    {
        question: "What is a memory leak in JavaScript?",
        answers: ["A syntax error", "When memory that is no longer needed is not released", "When variables are undefined", "When too many loops run"],
        correct: "When memory that is no longer needed is not released"
    },
    {
        question: "Which of these creates a true deep clone of an object in modern JS?",
        answers: ["Object.assign()", "Spread operator", "structuredClone()", "JSON.parse(JSON.stringify())"],
        correct: "structuredClone()"
    },
    {
        question: "What does the instanceof operator check?",
        answers: ["The type of a variable", "Whether an object was created by a specific constructor", "If a value is null", "If a property exists"],
        correct: "Whether an object was created by a specific constructor"
    },
    {
        question: "What will console.log(null == undefined) output?",
        answers: ["false", "true", "NaN", "ReferenceError"],
        correct: "true"
    },
    {
        question: "What will console.log(null === undefined) output?",
        answers: ["true", "false", "null", "undefined"],
        correct: "false"
    },
    {
        question: "What is the purpose of the finally block in try/catch?",
        answers: ["It runs only if there's an error", "It runs only if there's no error", "It always runs regardless of error or success", "It catches specific errors"],
        correct: "It always runs regardless of error or success"
    },
    {
        question: "What does Array.prototype.flat(Infinity) do?",
        answers: ["Creates an infinite array", "Flattens all levels of nested arrays", "Throws an error", "Flattens only two levels"],
        correct: "Flattens all levels of nested arrays"
    },
    {
        question: "What is a Set in JavaScript?",
        answers: ["An ordered list of values", "A collection of unique values", "A type of object", "An array with fixed size"],
        correct: "A collection of unique values"
    },
    {
        question: "What does the Array.prototype.find() method return?",
        answers: ["All matching elements", "The index of the first match", "The first element that passes the test", "true or false"],
        correct: "The first element that passes the test"
    },
    {
        question: "What happens when you access a variable declared with let before its declaration?",
        answers: ["Returns undefined", "Returns null", "Throws a ReferenceError", "Returns 0"],
        correct: "Throws a ReferenceError"
    },
    {
        question: "What does the comma operator do in JavaScript?",
        answers: ["Separates array items only", "Evaluates each operand from left to right and returns the last value", "Creates a tuple", "Combines two statements into one line"],
        correct: "Evaluates each operand from left to right and returns the last value"
    }
]