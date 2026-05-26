export const mathematicsQuestions = [

    // ============ SETS (12 questions) ============
    {
        question: "If A = {1, 2, 3} and B = {3, 4, 5}, what is A ∩ B?",
        answers: ["{1, 2, 3, 4, 5}", "{3}", "{1, 2}", "{4, 5}"],
        correct: "{3}"
    },
    {
        question: "A set has 3 elements. How many subsets does it have?",
        answers: ["6", "9", "8", "3"],
        correct: "8"
    },
    {
        question: "If A ⊂ B, what is A ∪ B?",
        answers: ["A", "B", "A ∩ B", "The empty set"],
        correct: "B"
    },
    {
        question: "What is A ∩ A' (A intersect the complement of A)?",
        answers: ["A", "The universal set", "The empty set", "A'"],
        correct: "The empty set"
    },
    {
        question: "Set A has 5 elements, Set B has 4 elements, and A ∩ B has 2 elements. How many elements are in A ∪ B?",
        answers: ["11", "9", "7", "6"],
        correct: "7"
    },
    {
        question: "Which of these is always true for any set A?",
        answers: ["A ∩ A' = A", "A ∪ A' = A", "A ∪ A' = Universal set", "A ∩ A = empty set"],
        correct: "A ∪ A' = Universal set"
    },
    {
        question: "If the universal set U = {1,2,3,4,5} and A = {2,4}, what is A'?",
        answers: ["{1,3,5}", "{2,4}", "{1,2,3}", "{3,4,5}"],
        correct: "{1,3,5}"
    },
    {
        question: "Can a set be a subset of itself?",
        answers: ["No — a subset must be smaller", "Only if it's the empty set", "Yes — every set is a subset of itself", "Only if it has one element"],
        correct: "Yes — every set is a subset of itself"
    },
    {
        question: "How many elements does the empty set have?",
        answers: ["1", "0", "Undefined", "It depends on context"],
        correct: "0"
    },
    {
        question: "If A = {1,2,3,4} and B = {3,4,5,6}, what is A \\ B (A minus B)?",
        answers: ["{3,4}", "{1,2}", "{5,6}", "{1,2,5,6}"],
        correct: "{1,2}"
    },
    {
        question: "If A = {1, 2, 3} and B = {1, 2, 3}, which statement is true?",
        answers: ["A ⊂ B only", "B ⊂ A only", "A = B and each is a subset of the other", "They are not related"],
        correct: "A = B and each is a subset of the other"
    },
    {
        question: "How many subsets does the empty set have?",
        answers: ["0", "2", "1", "Undefined"],
        correct: "1"
    },

    // ============ SEQUENCES & SERIES (12 questions) ============
    {
        question: "The first term of an arithmetic sequence is 3 and the common difference is 4. What is the 5th term?",
        answers: ["19", "23", "15", "20"],
        correct: "19"
    },
    {
        question: "What is the sum of the first 100 positive integers?",
        answers: ["5000", "10000", "5050", "4950"],
        correct: "5050"
    },
    {
        question: "A geometric sequence starts 2, 6, 18... What is the next term?",
        answers: ["36", "24", "54", "72"],
        correct: "54"
    },
    {
        question: "Which sequence is arithmetic?",
        answers: ["1, 2, 4, 8, 16", "3, 6, 12, 24", "5, 8, 11, 14", "1, 1, 2, 3, 5"],
        correct: "5, 8, 11, 14"
    },
    {
        question: "The nth term of a sequence is 2n + 1. What is the 10th term?",
        answers: ["20", "21", "22", "19"],
        correct: "21"
    },
    {
        question: "An arithmetic series has first term 1, last term 99, and 50 terms. What is the sum?",
        answers: ["2500", "5000", "2550", "4950"],
        correct: "2500"
    },
    {
        question: "What is the common ratio of the geometric sequence 81, 27, 9, 3...?",
        answers: ["3", "-3", "1/3", "-1/3"],
        correct: "1/3"
    },
    {
        question: "If the sum of an infinite geometric series exists, what must be true about the common ratio r?",
        answers: ["r > 1", "r = 1", "|r| < 1", "r > 0"],
        correct: "|r| < 1"
    },
    {
        question: "The 3rd term of an arithmetic sequence is 10 and the 7th term is 22. What is the common difference?",
        answers: ["2", "3", "4", "6"],
        correct: "3"
    },
    {
        question: "What type of sequence is 1, 1, 2, 3, 5, 8, 13?",
        answers: ["Arithmetic", "Geometric", "Fibonacci", "Quadratic"],
        correct: "Fibonacci"
    },
    {
        question: "What is the 10th term of the geometric sequence 2, 6, 18...?",
        answers: ["2 × 3⁹", "2 × 3¹⁰", "3⁹", "10 × 3"],
        correct: "2 × 3⁹"
    },
    {
        question: "An arithmetic sequence has first term 7 and common difference -3. What is the 6th term?",
        answers: ["-8", "-11", "-5", "-2"],
        correct: "-8"
    },

    // ============ FUNCTIONS & DOMAINS (12 questions) ============
    {
        question: "What is the domain of f(x) = 1/x?",
        answers: ["All real numbers", "All real numbers except 0", "Only positive numbers", "Only integers"],
        correct: "All real numbers except 0"
    },
    {
        question: "If f(x) = x², what is f(-3)?",
        answers: ["-9", "9", "-6", "6"],
        correct: "9"
    },
    {
        question: "What is the domain of f(x) = √x?",
        answers: ["All real numbers", "All integers", "x ≥ 0", "x > 0"],
        correct: "x ≥ 0"
    },
    {
        question: "If f(x) = 2x + 3, what is f(f(1))?",
        answers: ["10", "13", "7", "11"],
        correct: "13"
    },
    {
        question: "A function f is one-to-one. What does this mean?",
        answers: ["Every x maps to the same y", "Different x values always give different y values", "Every y has exactly one x and one additional value", "The function has only one term"],
        correct: "Different x values always give different y values"
    },
    {
        question: "What is the range of f(x) = x² for all real x?",
        answers: ["All real numbers", "x ≥ 0", "x > 0", "All integers"],
        correct: "x ≥ 0"
    },
    {
        question: "If f(x) = x + 2 and g(x) = 3x, what is f(g(x))?",
        answers: ["3x + 2", "3(x + 2)", "x + 6", "3x² + 2"],
        correct: "3x + 2"
    },
    {
        question: "Which of these is NOT a function?",
        answers: ["f(x) = x²", "f(x) = 2x + 1", "x² + y² = 4", "f(x) = |x|"],
        correct: "x² + y² = 4"
    },
    {
        question: "What is the domain of f(x) = √(x - 3)?",
        answers: ["x > 3", "x ≥ 3", "x ≠ 3", "All real numbers"],
        correct: "x ≥ 3"
    },
    {
        question: "If f(x) = 5x - 2, what is the inverse function f⁻¹(x)?",
        answers: ["(x + 2)/5", "(x - 2)/5", "5x + 2", "1/(5x - 2)"],
        correct: "(x + 2)/5"
    },
    {
        question: "If f(x) = x² - 4, for what values of x does f(x) = 0?",
        answers: ["x = 4 only", "x = ±2", "x = 2 only", "x = ±4"],
        correct: "x = ±2"
    },
    {
        question: "What does it mean for a function to be onto (surjective)?",
        answers: ["Every input has exactly one output", "Every output has exactly one input", "Every possible output value is hit by at least one input", "The function passes the vertical line test"],
        correct: "Every possible output value is hit by at least one input"
    },

    // ============ DIFFERENTIATION (12 questions) ============
    {
        question: "What is the derivative of f(x) = x³?",
        answers: ["x²", "3x²", "3x", "x⁴/4"],
        correct: "3x²"
    },
    {
        question: "What is the derivative of a constant?",
        answers: ["1", "The constant itself", "0", "Undefined"],
        correct: "0"
    },
    {
        question: "If f(x) = x² + 3x + 5, what is f'(x)?",
        answers: ["2x + 3", "x + 3", "2x + 3 + 5", "2x"],
        correct: "2x + 3"
    },
    {
        question: "What does f'(x) = 0 tell you about f(x) at that point?",
        answers: ["f(x) = 0 at that point", "The function is undefined", "The gradient is zero — possibly a turning point", "The function is increasing"],
        correct: "The gradient is zero — possibly a turning point"
    },
    {
        question: "What is the derivative of f(x) = eˣ?",
        answers: ["xeˣ⁻¹", "eˣ⁺¹", "eˣ", "1/eˣ"],
        correct: "eˣ"
    },
    {
        question: "If y = x⁵, what is dy/dx?",
        answers: ["x⁴", "5x⁴", "5x⁵", "x⁶/6"],
        correct: "5x⁴"
    },
    {
        question: "What is the second derivative of f(x) = x⁴?",
        answers: ["4x³", "12x²", "4x", "12x³"],
        correct: "12x²"
    },
    {
        question: "What is the derivative of f(x) = ln(x)?",
        answers: ["ln(x)/x", "1/x", "x", "eˣ"],
        correct: "1/x"
    },
    {
        question: "If f'(x) > 0 on an interval, what does this mean?",
        answers: ["f is decreasing on that interval", "f has a maximum on that interval", "f is increasing on that interval", "f is constant on that interval"],
        correct: "f is increasing on that interval"
    },
    {
        question: "What is the derivative of sin(x)?",
        answers: ["-sin(x)", "cos(x)", "-cos(x)", "tan(x)"],
        correct: "cos(x)"
    },
    {
        question: "What is the derivative of f(x) = cos(x)?",
        answers: ["sin(x)", "-sin(x)", "tan(x)", "-cos(x)"],
        correct: "-sin(x)"
    },
    {
        question: "Using the product rule, what is the derivative of f(x) = x·sin(x)?",
        answers: ["cos(x)", "sin(x) + x·cos(x)", "x·cos(x)", "sin(x) - x·cos(x)"],
        correct: "sin(x) + x·cos(x)"
    },

    // ============ INTEGRATION (10 questions) ============
    {
        question: "What is ∫x² dx?",
        answers: ["2x", "x³ + C", "x³/3 + C", "3x²"],
        correct: "x³/3 + C"
    },
    {
        question: "What is ∫cos(x) dx?",
        answers: ["-sin(x) + C", "sin(x) + C", "-cos(x) + C", "tan(x) + C"],
        correct: "sin(x) + C"
    },
    {
        question: "Integration is the reverse of what operation?",
        answers: ["Multiplication", "Differentiation", "Finding limits", "Substitution"],
        correct: "Differentiation"
    },
    {
        question: "What is ∫eˣ dx?",
        answers: ["eˣ⁺¹ + C", "xeˣ + C", "eˣ + C", "eˣ/x + C"],
        correct: "eˣ + C"
    },
    {
        question: "What does the definite integral ∫[a to b] f(x) dx represent geometrically?",
        answers: ["The gradient at point b", "The area under the curve between x = a and x = b", "The maximum value of f(x)", "The length of the curve"],
        correct: "The area under the curve between x = a and x = b"
    },
    {
        question: "What is ∫1/x dx?",
        answers: ["x + C", "-1/x² + C", "ln|x| + C", "eˣ + C"],
        correct: "ln|x| + C"
    },
    {
        question: "What is ∫[0 to 2] 3x² dx?",
        answers: ["6", "8", "12", "4"],
        correct: "8"
    },
    {
        question: "What is the constant of integration 'C' in an indefinite integral?",
        answers: ["Always zero", "A specific number you calculate", "An arbitrary constant representing any constant that disappears when differentiated", "The lower limit of integration"],
        correct: "An arbitrary constant representing any constant that disappears when differentiated"
    },
    {
        question: "What is ∫sin(x) dx?",
        answers: ["cos(x) + C", "-cos(x) + C", "sin(x) + C", "-sin(x) + C"],
        correct: "-cos(x) + C"
    },
    {
        question: "What is ∫[1 to 3] 2x dx?",
        answers: ["4", "6", "8", "9"],
        correct: "8"
    },

    // ============ TRIGONOMETRY (10 questions) ============
    {
        question: "What is sin(90°)?",
        answers: ["0", "√2/2", "1", "undefined"],
        correct: "1"
    },
    {
        question: "What is cos(0°)?",
        answers: ["0", "1", "-1", "undefined"],
        correct: "1"
    },
    {
        question: "What is tan(45°)?",
        answers: ["0", "√2", "1/√2", "1"],
        correct: "1"
    },
    {
        question: "Which identity is always true?",
        answers: ["sin²x + cos²x = 2", "sin²x - cos²x = 1", "sin²x + cos²x = 1", "sinx + cosx = 1"],
        correct: "sin²x + cos²x = 1"
    },
    {
        question: "What is sin(180°)?",
        answers: ["1", "-1", "0", "undefined"],
        correct: "0"
    },
    {
        question: "If sin(x) = 0.5, what is one possible value of x in degrees?",
        answers: ["45°", "60°", "30°", "90°"],
        correct: "30°"
    },
    {
        question: "What is the period of sin(x)?",
        answers: ["π", "2π", "π/2", "4π"],
        correct: "2π"
    },
    {
        question: "What is cos(180°)?",
        answers: ["0", "1", "undefined", "-1"],
        correct: "-1"
    },
    {
        question: "What is tan(x) in terms of sin(x) and cos(x)?",
        answers: ["sin(x) + cos(x)", "cos(x)/sin(x)", "sin(x)/cos(x)", "sin(x) × cos(x)"],
        correct: "sin(x)/cos(x)"
    },
    {
        question: "For what value of x between 0° and 360° is cos(x) = -1?",
        answers: ["90°", "270°", "180°", "360°"],
        correct: "180°"
    },

    // ============ CONTINUITY (6 questions) ============
    {
        question: "For f(x) to be continuous at x = a, which must be true?",
        answers: ["f(a) must equal zero", "f(a) must exist, the limit must exist, and they must be equal", "The derivative must exist at x = a", "f(x) must be defined for all x"],
        correct: "f(a) must exist, the limit must exist, and they must be equal"
    },
    {
        question: "Is f(x) = 1/x continuous at x = 0?",
        answers: ["Yes — it approaches infinity", "Yes — it is defined everywhere", "No — f(0) is undefined", "No — but only because it's negative there"],
        correct: "No — f(0) is undefined"
    },
    {
        question: "A function that is differentiable at a point must also be...",
        answers: ["Discontinuous at that point", "Continuous at that point", "Equal to zero at that point", "Undefined at nearby points"],
        correct: "Continuous at that point"
    },
    {
        question: "If lim(x→2) f(x) = 5 but f(2) = 7, is f continuous at x = 2?",
        answers: ["Yes — the limit exists", "Yes — f(2) is defined", "No — the limit and f(2) are not equal", "It depends on the rest of the function"],
        correct: "No — the limit and f(2) are not equal"
    },
    {
        question: "Which of these functions is continuous everywhere?",
        answers: ["f(x) = 1/x", "f(x) = tan(x)", "f(x) = x² + 5", "f(x) = √(x - 5)"],
        correct: "f(x) = x² + 5"
    },
    {
        question: "If f is continuous on [a,b] and f(a) < 0 and f(b) > 0, what does the Intermediate Value Theorem guarantee?",
        answers: ["f has a maximum in [a,b]", "f is differentiable in [a,b]", "There exists at least one c in (a,b) where f(c) = 0", "f is increasing on [a,b]"],
        correct: "There exists at least one c in (a,b) where f(c) = 0"
    },

    // ============ TRICKY THINKING — 30% (26 questions) ============
    {
        question: "How many times does the digit '1' appear when you write all integers from 1 to 20?",
        answers: ["10", "11", "12", "13"],
        correct: "12"
    },
    {
        question: "If you multiply all integers from 1 to 100 together, how many zeros are at the end of the result?",
        answers: ["20", "24", "25", "10"],
        correct: "24"
    },
    {
        question: "A snail climbs 3m up a wall during the day and slides 2m down at night. The wall is 10m tall. On which day does the snail reach the top?",
        answers: ["Day 8", "Day 10", "Day 7", "Day 9"],
        correct: "Day 8"
    },
    {
        question: "What is 0.999... (repeating forever) equal to?",
        answers: ["Slightly less than 1", "It never equals anything — it's infinite", "Exactly 1", "0.9̄ is undefined"],
        correct: "Exactly 1"
    },
    {
        question: "You have two ropes. Each burns completely in 60 minutes but not at a uniform rate. How do you measure exactly 45 minutes?",
        answers: ["Burn both ropes from one end simultaneously", "Light rope 1 from both ends and rope 2 from one end — when rope 1 finishes, light rope 2 from the other end", "Cut rope 1 in half and burn it", "Burn rope 2 from both ends only"],
        correct: "Light rope 1 from both ends and rope 2 from one end — when rope 1 finishes, light rope 2 from the other end"
    },
    {
        question: "Is the sum of all positive integers 1 + 2 + 3 + 4 + ... equal to -1/12 in any mathematical context?",
        answers: ["No — it's clearly infinite", "Yes — in the Ramanujan summation and certain areas of physics and string theory", "Only if you stop at a certain number", "Only in complex number theory"],
        correct: "Yes — in the Ramanujan summation and certain areas of physics and string theory"
    },
    {
        question: "A bat and ball cost $1.10 in total. The bat costs $1 more than the ball. How much does the ball cost?",
        answers: ["$0.10", "$0.15", "$0.05", "$0.20"],
        correct: "$0.05"
    },
    {
        question: "What is the next number in the sequence: 1, 4, 9, 16, 25...?",
        answers: ["30", "36", "32", "49"],
        correct: "36"
    },
    {
        question: "If f(x) = x + 1 and you apply f three times starting from 0, what do you get?",
        answers: ["1", "2", "3", "4"],
        correct: "3"
    },
    {
        question: "You flip a fair coin 10 times and get heads every time. What is the probability of heads on the 11th flip?",
        answers: ["Less than 50% — tails is overdue", "More than 50% — heads is on a streak", "Exactly 50%", "It depends on the coin"],
        correct: "Exactly 50%"
    },
    {
        question: "A room has 23 people in it. What is the approximate probability that at least two share the same birthday?",
        answers: ["About 10%", "About 25%", "About 50%", "About 75%"],
        correct: "About 50%"
    },
    {
        question: "What is the maximum number of times two circles can intersect?",
        answers: ["1", "3", "2", "4"],
        correct: "2"
    },
    {
        question: "Which is larger: 2³² or 3²²?",
        answers: ["2³²", "They are equal", "3²²", "Cannot be determined without a calculator"],
        correct: "2³²"
    },
    {
        question: "If a function is even, which is true?",
        answers: ["f(-x) = -f(x)", "f(x) = f(x + 2)", "f(-x) = f(x)", "f(0) = 0"],
        correct: "f(-x) = f(x)"
    },
    {
        question: "What is the minimum number of straight lines needed to connect 4 points so every point connects to every other?",
        answers: ["4", "5", "6", "3"],
        correct: "6"
    },
    {
        question: "If the derivative of f is always positive, the function is...",
        answers: ["Always concave up", "Always decreasing", "Always increasing", "Always a straight line"],
        correct: "Always increasing"
    },
    {
        question: "You have a 3-litre jug and a 5-litre jug with no markings. How do you measure exactly 4 litres?",
        answers: ["Fill the 5L, pour into 3L until full, empty the 3L, pour the remaining 2L into 3L, refill 5L and pour 1L into 3L — leaving 4L in 5L jug", "Fill both jugs to halfway", "Fill the 3L twice and pour into 5L", "It's impossible with these two jugs"],
        correct: "Fill the 5L, pour into 3L until full, empty the 3L, pour the remaining 2L into 3L, refill 5L and pour 1L into 3L — leaving 4L in 5L jug"
    },
    {
        question: "What is the area of a square whose diagonal is 10?",
        answers: ["100", "25", "50", "√50"],
        correct: "50"
    },
    {
        question: "Can a function be both even and odd?",
        answers: ["No — they are opposites", "Only trigonometric functions", "Yes — only f(x) = 0 satisfies both conditions", "Yes — any constant function"],
        correct: "Yes — only f(x) = 0 satisfies both conditions"
    },
    {
        question: "What is the sum of interior angles of a polygon with n sides?",
        answers: ["180n", "360°", "(n-2) × 180°", "n × 90°"],
        correct: "(n-2) × 180°"
    },
    {
        question: "A father is 30 years older than his son. In 5 years, he will be 3 times his son's age. How old is the son now?",
        answers: ["5", "10", "8", "7"],
        correct: "10"
    },
    {
        question: "What is the largest prime number less than 20?",
        answers: ["17", "18", "19", "16"],
        correct: "19"
    },
    {
        question: "If you fold a piece of paper in half 10 times, how many layers do you have?",
        answers: ["20", "100", "512", "1024"],
        correct: "1024"
    },
    {
        question: "A function is its own inverse — meaning f(f(x)) = x. Which of these has that property?",
        answers: ["f(x) = x²", "f(x) = x + 1", "f(x) = 1/x", "f(x) = 2x"],
        correct: "f(x) = 1/x"
    },
    {
        question: "How many diagonals does a hexagon have?",
        answers: ["6", "8", "9", "12"],
        correct: "9"
    },
    {
        question: "What is the units digit of 7¹⁰⁰?",
        answers: ["7", "9", "3", "1"],
        correct: "1"
    }
]