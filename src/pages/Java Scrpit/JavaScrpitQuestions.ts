import type { DayType } from "../Constants/DayType";

interface QuestionStructure {
  question: string;
  explanation: string;
  inputs: string;
  expectedOutput?: string;
  examples?: { input: string; output: string; explanation?: string }[];
}

export const javaScriptQuestions: Record<DayType, QuestionStructure[]> = {
  "Day 1": [
    {
      question: "Array.prototype.map",
      explanation:
        "Write your own version of map. Take an array and a function (cb). Run cb on every item and return a NEW array with the results. Do not change the original array and do not use the built-in map.",
      inputs: "nums = [1, 2, 3], cb = (x) => x * 2",
      expectedOutput: "[2,4,6]",
      examples: [
        {
          input: "nums = [1, 2, 3], cb = (x) => x * 2",
          output: "[2,4,6]",
          explanation: "Each number is doubled: 1 → 2, 2 → 4, 3 → 6.",
        },
      ],
    },
    {
      question: "Array.prototype.filter",
      explanation:
        "Write your own version of filter. Return a new array with only the items for which cb returns true. Do not use the built-in filter.",
      inputs: "nums = [1, 2, 3, 4], cb = (x) => x % 2 === 0",
      expectedOutput: "[2,4]",
      examples: [
        {
          input: "nums = [1, 2, 3, 4], cb = (x) => x % 2 === 0",
          output: "[2,4]",
          explanation: "Only 2 and 4 are even, so only they are kept.",
        },
      ],
    },
    {
      question: "Array.prototype.reduce",
      explanation:
        "Write your own version of reduce. It turns an array into ONE value. Start with init, then for each item set acc = cb(acc, item). Return the final acc.",
      inputs: "nums = [1, 2, 3, 4], cb = (acc, x) => acc + x, init = 0",
      expectedOutput: "10",
      examples: [
        {
          input: "nums = [1, 2, 3, 4], cb = (acc, x) => acc + x, init = 0",
          output: "10",
          explanation: "0 + 1 = 1, 1 + 2 = 3, 3 + 3 = 6, 6 + 4 = 10.",
        },
      ],
    },
  ],
  "Day 2": [
    {
      question: "Deep Clone Utility",
      explanation:
        "Make a full copy of an object, including objects inside it. Changing the copy must not change the original. Print the copy, then check that the inner object is a different one.",
      inputs:
        "obj = { a: 1, b: { c: 2 } }; print the clone, then print obj.b !== clone.b",
      expectedOutput: '{"a":1,"b":{"c":2}}\ntrue',
      examples: [
        {
          input:
            "obj = { a: 1, b: { c: 2 } }; print the clone, then print obj.b !== clone.b",
          output: '{"a":1,"b":{"c":2}}\ntrue',
          explanation:
            "The copy has the same values. true means the inner object b was copied too.",
        },
      ],
    },
    {
      question: "Deep Equality Checker",
      explanation:
        "Check whether two values have the same content, even if they are two different objects. Compare inner arrays and objects too. Return true or false.",
      inputs: "a = { a: [1, 2] }, b = { a: [1, 2] }",
      expectedOutput: "true",
      examples: [
        {
          input: "a = { a: [1, 2] }, b = { a: [1, 2] }",
          output: "true",
          explanation: "Both have key a holding the array [1, 2].",
        },
      ],
    },
    {
      question: "Flatten Array with Depth Control",
      explanation:
        "An array can contain other arrays. Open the inner arrays only as many levels as 'depth' says.",
      inputs: "arr = [1, [2, [3]]], depth = 1",
      expectedOutput: "[1,2,[3]]",
      examples: [
        {
          input: "arr = [1, [2, [3]]], depth = 1",
          output: "[1,2,[3]]",
          explanation:
            "Only one level is opened, so [3] stays inside an array.",
        },
      ],
    },
  ],
  "Day 3": [
    {
      question: "Debounce Function with Trailing Edge",
      explanation:
        "Make a function wait before it runs. Each new call restarts the waiting time. It runs only once, after the calls stop for 'delay' milliseconds, using the last arguments.",
      inputs:
        'delay = 100ms; call with "first" at 0ms, "second" at 50ms, "third" at 80ms',
      expectedOutput: "ran: third",
      examples: [
        {
          input:
            'delay = 100ms; call with "first" at 0ms, "second" at 50ms, "third" at 80ms',
          output: "ran: third",
          explanation:
            'Each call cancels the one before it. Only "third" runs, at about 180ms.',
        },
      ],
    },
    {
      question: "Throttle Function",
      explanation:
        "Let a function run at most once in every 'limit' milliseconds. The first call runs immediately. Calls made too soon are ignored.",
      inputs: "limit = 100ms; calls 1, 2, 3, 4 at 0ms, 20ms, 50ms, 150ms",
      expectedOutput: "ran: call 1\nran: call 4",
      examples: [
        {
          input: "limit = 100ms; calls 1, 2, 3, 4 at 0ms, 20ms, 50ms, 150ms",
          output: "ran: call 1\nran: call 4",
          explanation:
            "Call 1 runs. Calls 2 and 3 are too soon. Call 4 is more than 100ms later, so it runs.",
        },
      ],
    },
    {
      question: "Multi-Argument Memoize Utility",
      explanation:
        'Remember the results of a function. If it is called again with the same arguments, return the saved result without calculating again. Print "computing..." inside the original function.',
      inputs: "add = (a, b) => a + b; call memoized add(1, 2) two times",
      expectedOutput: "computing...\n3\n3",
      examples: [
        {
          input: "add = (a, b) => a + b; call memoized add(1, 2) two times",
          output: "computing...\n3\n3",
          explanation:
            '"computing..." appears only once because the second call uses the saved result.',
        },
      ],
    },
  ],
  "Day 4": [
    {
      question: "Function.prototype.bind",
      explanation:
        "Write your own bind. Return a new function in which 'this' is always the given object. It is called later.",
      inputs:
        "fn = function (b) { return this.a + b }, ctx = { a: 2 }; call bound(3)",
      expectedOutput: "5",
      examples: [
        {
          input:
            "fn = function (b) { return this.a + b }, ctx = { a: 2 }; call bound(3)",
          output: "5",
          explanation: "this.a is 2 and b is 3, so 2 + 3 = 5.",
        },
      ],
    },
    {
      question: "Function.prototype.call",
      explanation:
        "Write your own call. Run a function immediately, using the given object as 'this', and pass the other arguments one by one.",
      inputs:
        "fn = function (b) { return this.a + b }, ctx = { a: 5 }, argument = 10",
      expectedOutput: "15",
      examples: [
        {
          input:
            "fn = function (b) { return this.a + b }, ctx = { a: 5 }, argument = 10",
          output: "15",
          explanation: "this.a is 5 and b is 10, so 15.",
        },
      ],
    },
    {
      question: "Dynamic Variable Currying",
      explanation:
        "Change a function so its arguments can be given in steps, such as f(1)(2)(3) or f(1, 2)(3). Run it once enough arguments are collected, or when it is called with empty ().",
      inputs:
        "fn = (a, b, c) => a + b + c; call curry(1)(2)(3) and curry(1, 2)(3)",
      expectedOutput: "6\n6",
      examples: [
        {
          input:
            "fn = (a, b, c) => a + b + c; call curry(1)(2)(3) and curry(1, 2)(3)",
          output: "6\n6",
          explanation: "Both ways collect 1, 2 and 3, so both print 6.",
        },
      ],
    },
  ],
  "Day 5": [
    {
      question: "Promisify Callbacks",
      explanation:
        "Some old functions return results through a callback (err, data). Wrap such a function so it returns a Promise instead.",
      inputs:
        'readData(path, cb) gives "data from " + path; call it with "file.txt" through promisify',
      expectedOutput: "data from file.txt",
      examples: [
        {
          input:
            'readData(path, cb) gives "data from " + path; call it with "file.txt" through promisify',
          output: "data from file.txt",
          explanation: "No error occurred, so the Promise gives the data.",
        },
      ],
    },
    {
      question: "Promise.all Polyfill",
      explanation:
        "Write your own Promise.all. Wait for all promises and return their results in the same order. If any one fails, fail immediately.",
      inputs: "[Promise.resolve(1), Promise.resolve(2), 3]",
      expectedOutput: "[1,2,3]",
      examples: [
        {
          input: "[Promise.resolve(1), Promise.resolve(2), 3]",
          output: "[1,2,3]",
          explanation: "All succeed, so you get all values in order.",
        },
      ],
    },
    {
      question: "Promise.allSettled Polyfill",
      explanation:
        "Wait for all promises to finish, whether they succeed or fail. Return one report for each.",
      inputs: '[Promise.resolve(1), Promise.reject("err")]',
      expectedOutput:
        '[{"status":"fulfilled","value":1},{"status":"rejected","reason":"err"}]',
      examples: [
        {
          input: '[Promise.resolve(1), Promise.reject("err")]',
          output:
            '[{"status":"fulfilled","value":1},{"status":"rejected","reason":"err"}]',
          explanation:
            'The first report is "fulfilled" with a value. The second is "rejected" with a reason.',
        },
      ],
    },
  ],
  "Day 6": [
    {
      question: "Promise.race Polyfill",
      explanation:
        "Return the result of whichever promise finishes first, success or failure.",
      inputs:
        'one promise gives "slow" after 100ms, another gives "fast" after 10ms',
      expectedOutput: "fast",
      examples: [
        {
          input:
            'one promise gives "slow" after 100ms, another gives "fast" after 10ms',
          output: "fast",
          explanation: "The 10ms promise finishes first.",
        },
      ],
    },
    {
      question: "Promise.any Polyfill",
      explanation:
        "Return the first SUCCESSFUL promise. Ignore failures. Fail with AggregateError only if all promises fail.",
      inputs: '[Promise.reject("err"), Promise.resolve(2)]',
      expectedOutput: "2",
      examples: [
        {
          input: '[Promise.reject("err"), Promise.resolve(2)]',
          output: "2",
          explanation:
            "The first fails and is ignored. The second succeeds with 2.",
        },
      ],
    },
    {
      question: "Global clearAllTimeout Tracker",
      explanation:
        "Keep track of every setTimeout, and write clearAllTimeout() to cancel all of them together.",
      inputs:
        'schedule timers that print "A" and "B" after 50ms, call clearAllTimeout(), then print a message',
      expectedOutput: "cleared, so A and B never print",
      examples: [
        {
          input:
            'schedule timers that print "A" and "B" after 50ms, call clearAllTimeout(), then print a message',
          output: "cleared, so A and B never print",
          explanation: "Both timers are cancelled, so A and B never appear.",
        },
      ],
    },
  ],
  "Day 7": [
    {
      question: "Two Sum",
      explanation:
        "Find two different numbers in the array that add up to target. Return their positions (indexes start at 0), smaller index first. There is exactly one answer.",
      inputs:
        "1) nums = [3, 4, 5, 6], target = 7   2) nums = [4, 5, 6], target = 10   3) nums = [5, 5], target = 10",
      expectedOutput: "[0,1]\n[0,2]\n[0,1]",
      examples: [
        {
          input:
            "1) nums = [3, 4, 5, 6], target = 7   2) nums = [4, 5, 6], target = 10   3) nums = [5, 5], target = 10",
          output: "[0,1]\n[0,2]\n[0,1]",
          explanation:
            "1) 3 + 4 = 7. 2) 4 + 6 = 10. 3) 5 + 5 = 10, using two different positions.",
        },
      ],
    },
    {
      question: "Valid Anagram",
      explanation:
        "Two words are anagrams if they use exactly the same letters the same number of times, in any order. Return true or false.",
      inputs: '1) s = "anagram", t = "nagaram"   2) s = "rat", t = "car"',
      expectedOutput: "true\nfalse",
      examples: [
        {
          input: '1) s = "anagram", t = "nagaram"   2) s = "rat", t = "car"',
          output: "true\nfalse",
          explanation:
            "The first pair has the same letters. The second does not.",
        },
      ],
    },
    {
      question: "Group Anagrams",
      explanation:
        "Put words made of the same letters into the same group. Keep groups in the order their first word appears.",
      inputs: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
      expectedOutput: '[["eat","tea","ate"],["tan","nat"],["bat"]]',
      examples: [
        {
          input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
          output: '[["eat","tea","ate"],["tan","nat"],["bat"]]',
          explanation:
            "eat, tea, ate share letters. tan, nat share letters. bat is alone.",
        },
      ],
    },
  ],
  "Day 8": [
    {
      question: "Longest Substring Without Repeating Characters",
      explanation:
        "Find the length of the longest continuous part of a string in which no letter repeats.",
      inputs: 's = "abcabcbb"',
      expectedOutput: "3",
      examples: [
        {
          input: 's = "abcabcbb"',
          output: "3",
          explanation:
            '"abc" is the longest part without a repeat, and its length is 3.',
        },
      ],
    },
    {
      question: "Valid Parentheses",
      explanation:
        "Check that every bracket ( [ { is closed by the matching bracket in the correct order.",
      inputs: '1) s = "()[]{}"   2) s = "(]"',
      expectedOutput: "true\nfalse",
      examples: [
        {
          input: '1) s = "()[]{}"   2) s = "(]"',
          output: "true\nfalse",
          explanation:
            "In the first all pairs match. In the second ( is closed by ].",
        },
      ],
    },
    {
      question: "Merge Two Sorted Lists",
      explanation:
        "You get two sorted linked lists. Join them into one sorted linked list. (The lists are shown as arrays.)",
      inputs: "l1 = [1, 2, 4], l2 = [1, 3, 4]",
      expectedOutput: "[1,1,2,3,4,4]",
      examples: [
        {
          input: "l1 = [1, 2, 4], l2 = [1, 3, 4]",
          output: "[1,1,2,3,4,4]",
          explanation: "Always take the smaller front value next.",
        },
      ],
    },
  ],
  "Day 9": [
    {
      question: "Pub-Sub Event Emitter",
      explanation:
        "Build an object where you can listen to an event with on(), stop with off(), and trigger it with emit().",
      inputs:
        'on("greet", fn) where fn prints "got:" and the message; then emit("greet", "hi")',
      expectedOutput: "got: hi",
      examples: [
        {
          input:
            'on("greet", fn) where fn prints "got:" and the message; then emit("greet", "hi")',
          output: "got: hi",
          explanation: 'emit calls every function listening to "greet".',
        },
      ],
    },
    {
      question: "Async Tasks in Series",
      explanation:
        "Run async tasks one after another. A task starts only after the one before it finishes. Return all results.",
      inputs: "task A takes 50ms, task B takes 10ms",
      expectedOutput: 'A done\nB done\n["A","B"]',
      examples: [
        {
          input: "task A takes 50ms, task B takes 10ms",
          output: 'A done\nB done\n["A","B"]',
          explanation: "B is faster but must wait for A.",
        },
      ],
    },
    {
      question: "Async Tasks with Concurrency Limits",
      explanation:
        "Run many async tasks, but never more than 'limit' at the same time. Return results in the original order.",
      inputs: "limit = 2; t1 takes 30ms, t2 60ms, t3 10ms, t4 10ms",
      expectedOutput:
        't1 start\nt2 start\nt3 start\nt4 start\n["t1","t2","t3","t4"]',
      examples: [
        {
          input: "limit = 2; t1 takes 30ms, t2 60ms, t3 10ms, t4 10ms",
          output:
            't1 start\nt2 start\nt3 start\nt4 start\n["t1","t2","t3","t4"]',
          explanation:
            "t1 and t2 start first. t3 starts when t1 ends, and t4 starts when t3 ends.",
        },
      ],
    },
  ],
  "Day 10": [
    {
      question: "Reverse a Linked List",
      explanation:
        "Reverse the direction of a linked list, so the last node becomes the first. (Shown as arrays.)",
      inputs: "head = [1, 2, 3, 4, 5]",
      expectedOutput: "[5,4,3,2,1]",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5]",
          output: "[5,4,3,2,1]",
          explanation: "The order is turned around.",
        },
      ],
    },
    {
      question: "Detect a Cycle in a Linked List",
      explanation:
        "Check whether a linked list loops back to an earlier node. Return true or false.",
      inputs: "list 3 → 2 → 0 → -4, and -4 points back to 2",
      expectedOutput: "true",
      examples: [
        {
          input: "list 3 → 2 → 0 → -4, and -4 points back to 2",
          output: "true",
          explanation: "Following the links never reaches an end.",
        },
      ],
    },
    {
      question: "Find the Middle Node of a Linked List",
      explanation:
        "Return the middle node of a linked list (for an even length, the second middle one). Print its value.",
      inputs: "head = [1, 2, 3, 4, 5]",
      expectedOutput: "3",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5]",
          output: "3",
          explanation: "3 is in the middle.",
        },
      ],
    },
  ],
  "Day 11": [
    {
      question: "Container With Most Water",
      explanation:
        "Each number is the height of a vertical line. Pick two lines that hold the most water. Water = shorter height × distance between them.",
      inputs: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
      expectedOutput: "49",
      examples: [
        {
          input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
          output: "49",
          explanation: "Lines of height 8 and 7 are 7 apart: 7 × 7 = 49.",
        },
      ],
    },
    {
      question: "3Sum",
      explanation:
        "Find all different groups of three numbers that add up to 0. Do not repeat a group.",
      inputs: "nums = [-1, 0, 1, 2, -1, -4]",
      expectedOutput: "[[-1,-1,2],[-1,0,1]]",
      examples: [
        {
          input: "nums = [-1, 0, 1, 2, -1, -4]",
          output: "[[-1,-1,2],[-1,0,1]]",
          explanation: "-1 + -1 + 2 = 0 and -1 + 0 + 1 = 0.",
        },
      ],
    },
    {
      question: "Best Time to Buy and Sell Stock",
      explanation:
        "Prices are listed day by day. Buy once and sell later. Return the biggest profit, or 0 if no profit is possible.",
      inputs: "prices = [7, 1, 5, 3, 6, 4]",
      expectedOutput: "5",
      examples: [
        {
          input: "prices = [7, 1, 5, 3, 6, 4]",
          output: "5",
          explanation: "Buy at 1 and sell at 6: profit 5.",
        },
      ],
    },
  ],
  "Day 12": [
    {
      question: "Binary Search implementation",
      explanation:
        "Find the index of target in a sorted array by checking the middle and dropping half each time. Return -1 if not found.",
      inputs: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
          output: "4",
          explanation: "9 is at index 4.",
        },
      ],
    },
    {
      question: "Search in a Rotated Sorted Array",
      explanation:
        "A sorted array was cut and its two parts swapped. Find the index of target, or -1.",
      inputs: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
          output: "4",
          explanation: "0 is at index 4.",
        },
      ],
    },
    {
      question: "Find First and Last Position of Element in Sorted Array",
      explanation:
        "Return the first and last index of target in a sorted array, or [-1, -1] if missing.",
      inputs: "nums = [5, 7, 7, 8, 8, 10], target = 8",
      expectedOutput: "[3,4]",
      examples: [
        {
          input: "nums = [5, 7, 7, 8, 8, 10], target = 8",
          output: "[3,4]",
          explanation: "8 is at indexes 3 and 4.",
        },
      ],
    },
  ],
  "Day 13": [
    {
      question: "Invert a Binary Tree",
      explanation:
        "Make a mirror image of a tree by swapping left and right children everywhere. Trees are shown level by level.",
      inputs: "root = [4, 2, 7, 1, 3, 6, 9]",
      expectedOutput: "[4,7,2,9,6,3,1]",
      examples: [
        {
          input: "root = [4, 2, 7, 1, 3, 6, 9]",
          output: "[4,7,2,9,6,3,1]",
          explanation: "2 and 7 swap, and their children swap too.",
        },
      ],
    },
    {
      question: "Maximum Depth of a Binary Tree",
      explanation:
        "Count the nodes on the longest path from the top (root) down to a leaf.",
      inputs: "root = [3, 9, 20, null, null, 15, 7]",
      expectedOutput: "3",
      examples: [
        {
          input: "root = [3, 9, 20, null, null, 15, 7]",
          output: "3",
          explanation: "The path 3 → 20 → 15 has 3 nodes.",
        },
      ],
    },
    {
      question: "Validate a Binary Search Tree",
      explanation:
        "Check that for every node, all values on the left are smaller and all values on the right are bigger.",
      inputs: "root = [2, 1, 3]",
      expectedOutput: "true",
      examples: [
        {
          input: "root = [2, 1, 3]",
          output: "true",
          explanation: "1 is less than 2 and 3 is greater than 2.",
        },
      ],
    },
  ],
  "Day 14": [
    {
      question: "Binary Tree Level Order Traversal",
      explanation:
        "Return the values of a tree level by level, from top to bottom and left to right.",
      inputs: "root = [3, 9, 20, null, null, 15, 7]",
      expectedOutput: "[[3],[9,20],[15,7]]",
      examples: [
        {
          input: "root = [3, 9, 20, null, null, 15, 7]",
          output: "[[3],[9,20],[15,7]]",
          explanation:
            "Level 1 is 3, level 2 is 9 and 20, level 3 is 15 and 7.",
        },
      ],
    },
    {
      question: "Lowest Common Ancestor of a BST",
      explanation:
        "In a binary search tree, find the lowest node that has both p and q below it (a node can count as its own ancestor). Print its value.",
      inputs: "root = [6, 2, 8, 0, 4, 7, 9], p = 2, q = 8",
      expectedOutput: "6",
      examples: [
        {
          input: "root = [6, 2, 8, 0, 4, 7, 9], p = 2, q = 8",
          output: "6",
          explanation:
            "2 is left of 6 and 8 is right of 6, so they split at 6.",
        },
      ],
    },
    {
      question: "Path Sum",
      explanation:
        "Check whether some path from the root down to a leaf adds up to target.",
      inputs: "root = [5, 4, 8, 11, null, 13, 4, 7, 2], target = 22",
      expectedOutput: "true",
      examples: [
        {
          input: "root = [5, 4, 8, 11, null, 13, 4, 7, 2], target = 22",
          output: "true",
          explanation: "5 + 4 + 11 + 2 = 22.",
        },
      ],
    },
  ],
  "Day 15": [
    {
      question: "Merge Intervals",
      explanation:
        "Each interval is [start, end]. Join all intervals that overlap.",
      inputs: "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]",
      expectedOutput: "[[1,6],[8,10],[15,18]]",
      examples: [
        {
          input: "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]",
          output: "[[1,6],[8,10],[15,18]]",
          explanation: "[1, 3] and [2, 6] overlap and become [1, 6].",
        },
      ],
    },
    {
      question: "Insert Interval",
      explanation:
        "Add a new interval into a sorted list of intervals that do not overlap, merging where needed.",
      inputs: "intervals = [[1, 3], [6, 9]], newInterval = [2, 5]",
      expectedOutput: "[[1,5],[6,9]]",
      examples: [
        {
          input: "intervals = [[1, 3], [6, 9]], newInterval = [2, 5]",
          output: "[[1,5],[6,9]]",
          explanation: "[2, 5] overlaps [1, 3], giving [1, 5].",
        },
      ],
    },
    {
      question: "Non-overlapping Intervals",
      explanation:
        "Find the smallest number of intervals to remove so that none overlap. Touching ends are allowed.",
      inputs: "intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]",
      expectedOutput: "1",
      examples: [
        {
          input: "intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]",
          output: "1",
          explanation: "Removing only [1, 3] is enough.",
        },
      ],
    },
  ],
  "Day 16": [
    {
      question: "Climbing Stairs",
      explanation:
        "You can climb 1 or 2 steps at a time. Count the different ways to reach step n.",
      inputs: "n = 3",
      expectedOutput: "3",
      examples: [
        {
          input: "n = 3",
          output: "3",
          explanation: "The ways are 1+1+1, 1+2 and 2+1.",
        },
      ],
    },
    {
      question: "Coin Change",
      explanation:
        "Find the smallest number of coins that make the amount. Coins can be reused. Return -1 if impossible.",
      inputs: "coins = [1, 2, 5], amount = 11",
      expectedOutput: "3",
      examples: [
        {
          input: "coins = [1, 2, 5], amount = 11",
          output: "3",
          explanation: "5 + 5 + 1 uses 3 coins.",
        },
      ],
    },
    {
      question: "House Robber",
      explanation:
        "Each number is money in a house. You cannot rob two houses next to each other. Return the most money possible.",
      inputs: "nums = [1, 2, 3, 1]",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [1, 2, 3, 1]",
          output: "4",
          explanation: "Rob the houses with 1 and 3: total 4.",
        },
      ],
    },
  ],
  "Day 17": [
    {
      question: "Longest Common Subsequence",
      explanation:
        "Find the length of the longest series of letters that appears in both words in the same order (gaps allowed).",
      inputs: 'text1 = "abcde", text2 = "ace"',
      expectedOutput: "3",
      examples: [
        {
          input: 'text1 = "abcde", text2 = "ace"',
          output: "3",
          explanation: '"ace" appears in both, length 3.',
        },
      ],
    },
    {
      question: "Word Break",
      explanation:
        "Check whether the string can be cut completely into words from the dictionary.",
      inputs: 's = "leetcode", dict = ["leet", "code"]',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "leetcode", dict = ["leet", "code"]',
          output: "true",
          explanation: '"leet" + "code" makes the whole string.',
        },
      ],
    },
    {
      question: "Unique Paths in a Grid",
      explanation:
        "A robot starts at the top-left of an m × n grid and moves only right or down. Count the paths to the bottom-right.",
      inputs: "m = 3, n = 7",
      expectedOutput: "28",
      examples: [
        {
          input: "m = 3, n = 7",
          output: "28",
          explanation: "There are 28 different paths.",
        },
      ],
    },
  ],
  "Day 18": [
    {
      question: "Number of Islands",
      explanation:
        'In the grid, "1" is land and "0" is water. Count groups of land connected up, down, left or right.',
      inputs: 'grid = [["1","1","0"], ["1","1","0"], ["0","0","1"]]',
      expectedOutput: "2",
      examples: [
        {
          input: 'grid = [["1","1","0"], ["1","1","0"], ["0","0","1"]]',
          output: "2",
          explanation: "There is one block of four and one single cell.",
        },
      ],
    },
    {
      question: "Clone Graph",
      explanation:
        "Make a deep copy of a connected graph. Each node has val and neighbors.",
      inputs:
        "node 1 and node 2 are neighbors of each other; print (copy !== original), copy value, neighbor value",
      expectedOutput: "true 1 2",
      examples: [
        {
          input:
            "node 1 and node 2 are neighbors of each other; print (copy !== original), copy value, neighbor value",
          output: "true 1 2",
          explanation: "The copy is a new object with the same values 1 and 2.",
        },
      ],
    },
    {
      question: "Course Schedule",
      explanation:
        "[a, b] means you must finish course b before course a. Return true if all courses can be finished.",
      inputs:
        "1) numCourses = 2, [[1, 0], [0, 1]]   2) numCourses = 2, [[1, 0]]",
      expectedOutput: "false\ntrue",
      examples: [
        {
          input:
            "1) numCourses = 2, [[1, 0], [0, 1]]   2) numCourses = 2, [[1, 0]]",
          output: "false\ntrue",
          explanation:
            "In the first, each course needs the other, which is impossible. The second works.",
        },
      ],
    },
  ],
  "Day 19": [
    {
      question: "Pipe Function",
      explanation:
        "Join functions so that they run from left to right. Each output is the next input.",
      inputs: "functions: x => x + 1, then x => x * 2; input = 5",
      expectedOutput: "12",
      examples: [
        {
          input: "functions: x => x + 1, then x => x * 2; input = 5",
          output: "12",
          explanation: "(5 + 1) × 2 = 12.",
        },
      ],
    },
    {
      question: "Compose Function",
      explanation: "Join functions so that they run from right to left.",
      inputs: "functions: x => x + 1, x => x * 2; input = 5",
      expectedOutput: "11",
      examples: [
        {
          input: "functions: x => x + 1, x => x * 2; input = 5",
          output: "11",
          explanation: "First 5 × 2 = 10, then 10 + 1 = 11.",
        },
      ],
    },
    {
      question: "Custom JSON.stringify Polyfill",
      explanation:
        "Write your own function that turns a value into a JSON text string.",
      inputs: 'value = { a: "hi", b: [1] }',
      expectedOutput: '{"a":"hi","b":[1]}',
      examples: [
        {
          input: 'value = { a: "hi", b: [1] }',
          output: '{"a":"hi","b":[1]}',
          explanation: "Keys and strings get double quotes.",
        },
      ],
    },
  ],
  "Day 20": [
    {
      question: "Custom Object.create Polyfill",
      explanation:
        "Create a new object that inherits from the given object (its prototype).",
      inputs: 'proto = { greet: () => "hi" }; call greet() on the new object',
      expectedOutput: "hi",
      examples: [
        {
          input:
            'proto = { greet: () => "hi" }; call greet() on the new object',
          output: "hi",
          explanation: "The new object finds greet through its prototype.",
        },
      ],
    },
    {
      question: "Array Chunking Utility",
      explanation:
        "Cut an array into smaller arrays of length 'size'. The last one may be shorter.",
      inputs: "arr = [1, 2, 3, 4, 5], size = 2",
      expectedOutput: "[[1,2],[3,4],[5]]",
      examples: [
        {
          input: "arr = [1, 2, 3, 4, 5], size = 2",
          output: "[[1,2],[3,4],[5]]",
          explanation: "Pairs are made and 5 is left alone.",
        },
      ],
    },
    {
      question: "Safe Object Property Getter",
      explanation:
        'Read a nested value using a text path like "a.b". Return undefined instead of crashing if something is missing.',
      inputs: 'obj = { a: { b: 2 } }; paths "a.b" and "a.c.d"',
      expectedOutput: "2\nundefined",
      examples: [
        {
          input: 'obj = { a: { b: 2 } }; paths "a.b" and "a.c.d"',
          output: "2\nundefined",
          explanation: "a.b exists. a.c does not.",
        },
      ],
    },
  ],
  "Day 21": [
    {
      question: "Array.prototype.flat Polyfill",
      explanation:
        "Write your own flat. Open nested arrays up to the given depth.",
      inputs: "arr = [1, [2, [3]]], depth = Infinity",
      expectedOutput: "[1,2,3]",
      examples: [
        {
          input: "arr = [1, [2, [3]]], depth = Infinity",
          output: "[1,2,3]",
          explanation: "All levels are opened.",
        },
      ],
    },
    {
      question: "Array.prototype.reduceRight Polyfill",
      explanation:
        "Like reduce, but go through the array from the last item to the first.",
      inputs: 'arr = ["a", "b", "c"], cb = (acc, x) => acc + x, init = ""',
      expectedOutput: "cba",
      examples: [
        {
          input: 'arr = ["a", "b", "c"], cb = (acc, x) => acc + x, init = ""',
          output: "cba",
          explanation: "Letters are added in the order c, b, a.",
        },
      ],
    },
    {
      question: "Array Intersection Tracker",
      explanation:
        "Return the items found in both arrays. A repeated item appears as many times as it occurs in both.",
      inputs: "nums1 = [1, 2, 2, 1], nums2 = [2, 2]",
      expectedOutput: "[2,2]",
      examples: [
        {
          input: "nums1 = [1, 2, 2, 1], nums2 = [2, 2]",
          output: "[2,2]",
          explanation: "Both arrays contain 2 twice.",
        },
      ],
    },
  ],
  "Day 22": [
    {
      question: "URL Query String Parser",
      explanation: "Turn the part of a URL after ? into an object.",
      inputs: 'str = "?name=gemini&role=peer&tag=ai"',
      expectedOutput: '{"name":"gemini","role":"peer","tag":"ai"}',
      examples: [
        {
          input: 'str = "?name=gemini&role=peer&tag=ai"',
          output: '{"name":"gemini","role":"peer","tag":"ai"}',
          explanation: "Each key=value pair becomes a property.",
        },
      ],
    },
    {
      question: "Proxy Negative Indexing Wrapper",
      explanation:
        "Use a Proxy so that negative indexes count from the end of an array.",
      inputs: "arr = [1, 2, 3], read index -1",
      expectedOutput: "3",
      examples: [
        {
          input: "arr = [1, 2, 3], read index -1",
          output: "3",
          explanation: "-1 means the last item.",
        },
      ],
    },
    {
      question: "String Template Substitution Engine",
      explanation:
        "Replace every {{key}} in a text with the matching value from an object.",
      inputs: 'tpl = "Hello {{name}}", data = { name: "World" }',
      expectedOutput: "Hello World",
      examples: [
        {
          input: 'tpl = "Hello {{name}}", data = { name: "World" }',
          output: "Hello World",
          explanation: "{{name}} is replaced by World.",
        },
      ],
    },
  ],
  "Day 23": [
    {
      question: "Fetch Request Auto-Retry Logic",
      explanation:
        "If an async request fails, try it again, up to 'retries' extra times. Print each try.",
      inputs: "a fake request fails twice and succeeds on try 3; retries = 3",
      expectedOutput: "try 1\ntry 2\ntry 3\nsuccess",
      examples: [
        {
          input:
            "a fake request fails twice and succeeds on try 3; retries = 3",
          output: "try 1\ntry 2\ntry 3\nsuccess",
          explanation: "The third try works, so no more retries are needed.",
        },
      ],
    },
    {
      question: "Minimal Redux Store Clone",
      explanation:
        "Build a small store with getState, dispatch and subscribe. A reducer decides how the state changes.",
      inputs: 'starting state = 0, action { type: "INC" } adds 1',
      expectedOutput: "1",
      examples: [
        {
          input: 'starting state = 0, action { type: "INC" } adds 1',
          output: "1",
          explanation: "After one INC the state is 1.",
        },
      ],
    },
    {
      question: "Virtual DOM Element Rendering Engine",
      explanation:
        "Turn an object that describes an element into a real browser element. Print its outerHTML. (Run in a browser.)",
      inputs: '{ type: "div", props: { className: "box" }, children: ["Hi"] }',
      expectedOutput: '<div class="box">Hi</div>',
      examples: [
        {
          input:
            '{ type: "div", props: { className: "box" }, children: ["Hi"] }',
          output: '<div class="box">Hi</div>',
          explanation: "A div with class box containing the text Hi.",
        },
      ],
    },
  ],
  "Day 24": [
    {
      question: "Sudoku Board Validation",
      explanation:
        'Check that no number repeats in any row, column or 3 × 3 box. "." means empty.',
      inputs:
        'empty 9×9 board with "5" at row 0, column 0; check; then also put "5" at row 0, column 8 and check',
      expectedOutput: "true\nfalse",
      examples: [
        {
          input:
            'empty 9×9 board with "5" at row 0, column 0; check; then also put "5" at row 0, column 8 and check',
          output: "true\nfalse",
          explanation:
            "The board is valid at first, then invalid because row 0 has two 5s.",
        },
      ],
    },
    {
      question: "Spiral Matrix Generator",
      explanation:
        "Read a grid in a clockwise spiral, starting at the top-left.",
      inputs: "matrix = [[1,2,3], [4,5,6], [7,8,9]]",
      expectedOutput: "[1,2,3,6,9,8,7,4,5]",
      examples: [
        {
          input: "matrix = [[1,2,3], [4,5,6], [7,8,9]]",
          output: "[1,2,3,6,9,8,7,4,5]",
          explanation: "Go right, down, left, up, then to the center.",
        },
      ],
    },
    {
      question: "Rotate 2D Matrix Clockwise",
      explanation:
        "Turn a square grid 90 degrees to the right (clockwise) and return it.",
      inputs: "matrix = [[1, 2], [3, 4]]",
      expectedOutput: "[[3,1],[4,2]]",
      examples: [
        {
          input: "matrix = [[1, 2], [3, 4]]",
          output: "[[3,1],[4,2]]",
          explanation:
            "The left column, read from bottom to top, becomes the first row.",
        },
      ],
    },
  ],
  "Day 25": [
    {
      question: "Longest Palindromic Substring",
      explanation:
        "Find the longest continuous part that reads the same forward and backward. If there is a tie, print the first one.",
      inputs: 's = "babad"',
      expectedOutput: "bab",
      examples: [
        {
          input: 's = "babad"',
          output: "bab",
          explanation:
            '"bab" and "aba" both have length 3, and "bab" comes first.',
        },
      ],
    },
    {
      question: "String Search Engine",
      explanation:
        "Return the index where needle first appears in haystack, or -1. Do not use indexOf.",
      inputs: 'haystack = "sadbutsad", needle = "sad"',
      expectedOutput: "0",
      examples: [
        {
          input: 'haystack = "sadbutsad", needle = "sad"',
          output: "0",
          explanation: "It first appears at index 0.",
        },
      ],
    },
    {
      question: "String Compression Utility",
      explanation:
        "Replace repeated letters with the letter and its count. Return the original if the result is not shorter.",
      inputs: 's = "aabcccccaaa"',
      expectedOutput: "a2b1c5a3",
      examples: [
        {
          input: 's = "aabcccccaaa"',
          output: "a2b1c5a3",
          explanation: "2 a, 1 b, 5 c, 3 a.",
        },
      ],
    },
  ],
  "Day 26": [
    {
      question: "Power Set Subsets Generation",
      explanation: "Return every possible subset, including the empty one.",
      inputs: "nums = [1, 2, 3]",
      expectedOutput: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
      examples: [
        {
          input: "nums = [1, 2, 3]",
          output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
          explanation: "3 numbers give 8 subsets.",
        },
      ],
    },
    {
      question: "Integer Array Permutations",
      explanation:
        "Return every possible order of the numbers (all different).",
      inputs: "nums = [1, 2]",
      expectedOutput: "[[1,2],[2,1]]",
      examples: [
        {
          input: "nums = [1, 2]",
          output: "[[1,2],[2,1]]",
          explanation: "Two numbers can be arranged in two ways.",
        },
      ],
    },
    {
      question: "Combination Sum Finder",
      explanation:
        "Find all different combinations that add up to target. A number can be used many times.",
      inputs: "candidates = [2, 3, 6, 7], target = 7",
      expectedOutput: "[[2,2,3],[7]]",
      examples: [
        {
          input: "candidates = [2, 3, 6, 7], target = 7",
          output: "[[2,2,3],[7]]",
          explanation: "2 + 2 + 3 = 7, and 7 alone.",
        },
      ],
    },
  ],
  "Day 27": [
    {
      question: "Least Recently Used (LRU) Cache",
      explanation:
        "Make a cache with limited size. When full, remove the item not used for the longest time. get returns -1 if missing.",
      inputs: "size 2: put(1,1), put(2,2), get(1), put(3,3), get(2)",
      expectedOutput: "1\n-1",
      examples: [
        {
          input: "size 2: put(1,1), put(2,2), get(1), put(3,3), get(2)",
          output: "1\n-1",
          explanation:
            "get(1) gives 1. Adding 3 removes key 2, so get(2) gives -1.",
        },
      ],
    },
    {
      question: "Min Stack Design",
      explanation:
        "Make a stack that can also tell its smallest value instantly.",
      inputs: "push 5, 3, 7, then getMin()",
      expectedOutput: "3",
      examples: [
        {
          input: "push 5, 3, 7, then getMin()",
          output: "3",
          explanation: "The smallest value is 3.",
        },
      ],
    },
    {
      question: "Queue Using Stacks",
      explanation: "Build a queue (first in, first out) using two stacks.",
      inputs: "enqueue(1), enqueue(2), dequeue()",
      expectedOutput: "1",
      examples: [
        {
          input: "enqueue(1), enqueue(2), dequeue()",
          output: "1",
          explanation: "1 entered first, so it leaves first.",
        },
      ],
    },
  ],
  "Day 28": [
    {
      question: "Kth Largest Element in an Array",
      explanation: "Return the kth biggest number.",
      inputs: "nums = [3, 2, 1, 5, 6, 4], k = 2",
      expectedOutput: "5",
      examples: [
        {
          input: "nums = [3, 2, 1, 5, 6, 4], k = 2",
          output: "5",
          explanation: "The biggest is 6 and the second biggest is 5.",
        },
      ],
    },
    {
      question: "Top K Frequent Elements",
      explanation:
        "Return the k numbers that appear most often, most frequent first.",
      inputs: "nums = [1, 1, 1, 2, 2, 3], k = 2",
      expectedOutput: "[1,2]",
      examples: [
        {
          input: "nums = [1, 1, 1, 2, 2, 3], k = 2",
          output: "[1,2]",
          explanation: "1 appears three times and 2 twice.",
        },
      ],
    },
    {
      question: "Merge K Sorted Lists",
      explanation: "Combine several sorted arrays into one sorted array.",
      inputs: "lists = [[1,4,5], [1,3,4], [2,6]]",
      expectedOutput: "[1,1,2,3,4,4,5,6]",
      examples: [
        {
          input: "lists = [[1,4,5], [1,3,4], [2,6]]",
          output: "[1,1,2,3,4,4,5,6]",
          explanation: "All values are joined in order.",
        },
      ],
    },
  ],
  "Day 29": [
    {
      question: "Longest Consecutive Sequence",
      explanation:
        "Find the length of the longest run of numbers like 1, 2, 3, 4, in any position of the array.",
      inputs: "nums = [100, 4, 200, 1, 3, 2]",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [100, 4, 200, 1, 3, 2]",
          output: "4",
          explanation: "1, 2, 3, 4 has length 4.",
        },
      ],
    },
    {
      question: "Product of Array Except Self",
      explanation:
        "For each position, return the product of all the other numbers. Do not use division.",
      inputs: "nums = [1, 2, 3, 4]",
      expectedOutput: "[24,12,8,6]",
      examples: [
        {
          input: "nums = [1, 2, 3, 4]",
          output: "[24,12,8,6]",
          explanation: "For the first position: 2 × 3 × 4 = 24.",
        },
      ],
    },
    {
      question: "Minimum Window Substring",
      explanation:
        "Find the shortest part of s that contains all letters of t.",
      inputs: 's = "ADOBECODEBANC", t = "ABC"',
      expectedOutput: "BANC",
      examples: [
        {
          input: 's = "ADOBECODEBANC", t = "ABC"',
          output: "BANC",
          explanation: '"BANC" is the shortest part containing A, B and C.',
        },
      ],
    },
  ],
  "Day 30": [
    {
      question: "Pacific Atlantic Water Flow",
      explanation:
        "Each number is a height. The Pacific touches the top and left edges, the Atlantic the bottom and right. Water flows to an equal or lower neighbor. Return cells [row, column] that reach both, sorted by row then column.",
      inputs: "matrix = [[1,2,2], [3,2,3], [2,4,5]]",
      expectedOutput: "[[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]",
      examples: [
        {
          input: "matrix = [[1,2,2], [3,2,3], [2,4,5]]",
          output: "[[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]",
          explanation:
            "Each listed cell has a downhill or flat path to both oceans.",
        },
      ],
    },
    {
      question: "Decode String Utility",
      explanation:
        "k[text] means repeat text k times. Brackets can be nested. Return the expanded string.",
      inputs: 's = "3[a]2[bc]"',
      expectedOutput: "aaabcbc",
      examples: [
        {
          input: 's = "3[a]2[bc]"',
          output: "aaabcbc",
          explanation: '"aaa" followed by "bcbc".',
        },
      ],
    },
    {
      question: "Trie (Prefix Tree) Implementation",
      explanation:
        "Build a Trie with insert, search (full word) and startsWith (beginning of a word).",
      inputs:
        'insert("apple"); search("apple"), startsWith("app"), search("app")',
      expectedOutput: "true\ntrue\nfalse",
      examples: [
        {
          input:
            'insert("apple"); search("apple"), startsWith("app"), search("app")',
          output: "true\ntrue\nfalse",
          explanation: '"apple" is a word. "app" is only a beginning.',
        },
      ],
    },
  ],
  "Day 31": [
    {
      question: "Micro-task Queue Scheduler",
      explanation:
        "Write schedule(fn) so that fn runs after the current code but before any setTimeout.",
      inputs: "a setTimeout, then schedule(fn), then a normal print",
      expectedOutput: "1. normal code\n2. microtask\n3. timeout",
      examples: [
        {
          input: "a setTimeout, then schedule(fn), then a normal print",
          output: "1. normal code\n2. microtask\n3. timeout",
          explanation: "Order: normal code, microtask, timeout.",
        },
      ],
    },
    {
      question: "Object.assign Polyfill",
      explanation:
        "Copy the properties of source objects into a target object and return the target.",
      inputs: "target = { a: 1 }, source = { b: 2 }",
      expectedOutput: '{"a":1,"b":2}',
      examples: [
        {
          input: "target = { a: 1 }, source = { b: 2 }",
          output: '{"a":1,"b":2}',
          explanation: "b is added to the target.",
        },
      ],
    },
    {
      question: "Nested Schema Validator Engine",
      explanation:
        "Check that data has the keys and types described by a schema, including inner objects.",
      inputs: 'schema: user.id must be a number; test id = 1 and id = "1"',
      expectedOutput: "true\nfalse",
      examples: [
        {
          input: 'schema: user.id must be a number; test id = 1 and id = "1"',
          output: "true\nfalse",
          explanation: '1 is a number. "1" is a string.',
        },
      ],
    },
  ],
  "Day 32": [
    {
      question: "Deep Object Filter",
      explanation:
        "Keep only values that pass the test, including inside inner objects. Remove inner objects that become empty.",
      inputs: "obj = { a: 1, b: { c: 2, d: 3 } }, cb = (v) => v > 2",
      expectedOutput: '{"b":{"d":3}}',
      examples: [
        {
          input: "obj = { a: 1, b: { c: 2, d: 3 } }, cb = (v) => v > 2",
          output: '{"b":{"d":3}}',
          explanation: "Only d = 3 passes.",
        },
      ],
    },
    {
      question: "Priority Task Execution Wrapper",
      explanation:
        "Make a task queue where high priority tasks run before low priority ones.",
      inputs: 'add a "low" task first, then a "high" task',
      expectedOutput: "high task\nlow task",
      examples: [
        {
          input: 'add a "low" task first, then a "high" task',
          output: "high task\nlow task",
          explanation: "High runs first even though it was added second.",
        },
      ],
    },
    {
      question: "Smart Data-Binding Mechanism",
      explanation:
        "Run a function automatically whenever a property of an object changes.",
      inputs: 'obj = { val: 1 }; bind "val"; then set obj.val = 2',
      expectedOutput: "changed to 2",
      examples: [
        {
          input: 'obj = { val: 1 }; bind "val"; then set obj.val = 2',
          output: "changed to 2",
          explanation: "Setting the new value triggers the function.",
        },
      ],
    },
  ],
  "Day 33": [
    {
      question: "Find Missing Number",
      explanation:
        "The array holds different numbers from 0 to n with one missing. Find it.",
      inputs: "nums = [3, 0, 1]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [3, 0, 1]",
          output: "2",
          explanation: "From 0 to 3, the number 2 is missing.",
        },
      ],
    },
    {
      question: "Move Zeroes",
      explanation:
        "Move all zeroes to the end, keeping the order of the other numbers. Change the same array.",
      inputs: "nums = [0, 1, 0, 3, 12]",
      expectedOutput: "[1,3,12,0,0]",
      examples: [
        {
          input: "nums = [0, 1, 0, 3, 12]",
          output: "[1,3,12,0,0]",
          explanation: "1, 3, 12 stay in order and zeroes go last.",
        },
      ],
    },
    {
      question: "Majority Element Detection",
      explanation: "Find the number that appears more than half of the time.",
      inputs: "nums = [2, 2, 1, 1, 1, 2, 2]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [2, 2, 1, 1, 1, 2, 2]",
          output: "2",
          explanation: "2 appears 4 times out of 7.",
        },
      ],
    },
  ],
  "Day 34": [
    {
      question: "Detect Subtree Configurations",
      explanation:
        "Check whether subRoot appears inside root with exactly the same shape and values.",
      inputs: "root = [3, 4, 5, 1, 2], subRoot = [4, 1, 2]",
      expectedOutput: "true",
      examples: [
        {
          input: "root = [3, 4, 5, 1, 2], subRoot = [4, 1, 2]",
          output: "true",
          explanation: "The branch starting at 4 is identical.",
        },
      ],
    },
    {
      question: "Symmetric Tree Verification",
      explanation: "Check whether a tree is a mirror image of itself.",
      inputs: "root = [1, 2, 2, 3, 4, 4, 3]",
      expectedOutput: "true",
      examples: [
        {
          input: "root = [1, 2, 2, 3, 4, 4, 3]",
          output: "true",
          explanation: "The left and right sides mirror each other.",
        },
      ],
    },
    {
      question: "Sorted Array to Balanced BST",
      explanation:
        "Build a balanced binary search tree from a sorted array. When there are two middle values, use the left one. Print level by level.",
      inputs: "nums = [-10, -3, 0, 5, 9]",
      expectedOutput: "[0,-10,5,null,-3,null,9]",
      examples: [
        {
          input: "nums = [-10, -3, 0, 5, 9]",
          output: "[0,-10,5,null,-3,null,9]",
          explanation:
            "0 is the root, -10 starts the left side and 5 the right side.",
        },
      ],
    },
  ],
  "Day 35": [
    {
      question: "Kth Smallest Element in a BST",
      explanation: "Return the kth smallest value in a binary search tree.",
      inputs: "root = [3, 1, 4, null, 2], k = 1",
      expectedOutput: "1",
      examples: [
        {
          input: "root = [3, 1, 4, null, 2], k = 1",
          output: "1",
          explanation: "The smallest value is 1.",
        },
      ],
    },
    {
      question: "Binary Tree Right Side View",
      explanation:
        "Return the values you see when looking at the tree from the right side.",
      inputs: "root = [1, 2, 3, null, 5, null, 4]",
      expectedOutput: "[1,3,4]",
      examples: [
        {
          input: "root = [1, 2, 3, null, 5, null, 4]",
          output: "[1,3,4]",
          explanation: "The last node of each level is 1, 3, 4.",
        },
      ],
    },
    {
      question: "Serialize and Deserialize a Binary Tree",
      explanation:
        'Turn a tree into a string, then rebuild it. Use the order node, left, right, writing "null" for empty places.',
      inputs: "root = [1, 2, 3]; print the string, then the rebuilt tree",
      expectedOutput: "1,2,null,null,3,null,null\n[1,2,3]",
      examples: [
        {
          input: "root = [1, 2, 3]; print the string, then the rebuilt tree",
          output: "1,2,null,null,3,null,null\n[1,2,3]",
          explanation:
            "The string records empty children, so the same tree can be rebuilt.",
        },
      ],
    },
  ],
  "Day 36": [
    {
      question: "Single Element in a Sorted Array",
      explanation:
        "Every number appears twice except one. Find it in O(log n) time.",
      inputs: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]",
          output: "2",
          explanation: "Only 2 has no pair.",
        },
      ],
    },
    {
      question: "Number of 1 Bits",
      explanation: "Count the 1s in the binary form of a number.",
      inputs: "n = 0b1011 (which is 11)",
      expectedOutput: "3",
      examples: [
        {
          input: "n = 0b1011 (which is 11)",
          output: "3",
          explanation: "1011 contains three 1s.",
        },
      ],
    },
    {
      question: "Reverse 32-Bits Unsigned Integer",
      explanation:
        "Write the number as 32 bits, reverse their order, and return the new number.",
      inputs: "n = 43261596",
      expectedOutput: "964176192",
      examples: [
        {
          input: "n = 43261596",
          output: "964176192",
          explanation: "The reversed bits equal 964176192.",
        },
      ],
    },
  ],
  "Day 37": [
    {
      question: "Jump Game",
      explanation:
        "Each number is the longest jump from that position. Can you reach the last position?",
      inputs: "1) [2, 3, 1, 1, 4]   2) [3, 2, 1, 0, 4]",
      expectedOutput: "true\nfalse",
      examples: [
        {
          input: "1) [2, 3, 1, 1, 4]   2) [3, 2, 1, 0, 4]",
          output: "true\nfalse",
          explanation:
            "The first can reach the end. The second gets stuck at 0.",
        },
      ],
    },
    {
      question: "Gas Station Circuit Loop",
      explanation:
        "gas[i] is fuel gained and cost[i] is fuel needed to reach the next station. Return the start index to complete the circle, or -1.",
      inputs: "gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]",
      expectedOutput: "3",
      examples: [
        {
          input: "gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]",
          output: "3",
          explanation: "Starting at index 3, the fuel never goes below zero.",
        },
      ],
    },
    {
      question: "Task Scheduler Pattern",
      explanation:
        "Each task takes 1 time unit. The same task needs n units of rest before running again. Find the minimum total time.",
      inputs: 'tasks = ["A","A","A","B","B","B"], n = 2',
      expectedOutput: "8",
      examples: [
        {
          input: 'tasks = ["A","A","A","B","B","B"], n = 2',
          output: "8",
          explanation: "A B idle A B idle A B = 8 units.",
        },
      ],
    },
  ],
  "Day 38": [
    {
      question: "Longest Increasing Subsequence",
      explanation:
        "Find the length of the longest series of increasing numbers (gaps allowed, order kept).",
      inputs: "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
          output: "4",
          explanation: "2, 3, 7, 101 has length 4.",
        },
      ],
    },
    {
      question: "Levenshtein Edit Distance",
      explanation:
        "Find the fewest inserts, deletes or replacements needed to change word1 into word2.",
      inputs: 'word1 = "horse", word2 = "ros"',
      expectedOutput: "3",
      examples: [
        {
          input: 'word1 = "horse", word2 = "ros"',
          output: "3",
          explanation: "Replace h with r, delete r, delete e: 3 steps.",
        },
      ],
    },
    {
      question: "Coin Change II Combinations",
      explanation:
        "Count the different coin combinations that make the amount. Order does not matter.",
      inputs: "amount = 5, coins = [1, 2, 5]",
      expectedOutput: "4",
      examples: [
        {
          input: "amount = 5, coins = [1, 2, 5]",
          output: "4",
          explanation: "5; 2+2+1; 2+1+1+1; 1+1+1+1+1.",
        },
      ],
    },
  ],
  "Day 39": [
    {
      question: "Find the Duplicate Number",
      explanation:
        "An array of n+1 numbers from 1 to n has one repeated number. Find it without changing the array.",
      inputs: "nums = [1, 3, 4, 2, 2]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [1, 3, 4, 2, 2]",
          output: "2",
          explanation: "2 appears twice.",
        },
      ],
    },
    {
      question: "Search a 2D Matrix efficiently",
      explanation:
        "Each row is sorted and starts higher than the previous row ends. Check whether target exists.",
      inputs: "matrix = [[1,3,5], [10,11,16]], target = 3",
      expectedOutput: "true",
      examples: [
        {
          input: "matrix = [[1,3,5], [10,11,16]], target = 3",
          output: "true",
          explanation: "3 is in the first row.",
        },
      ],
    },
    {
      question: "Find Peak Element Location",
      explanation:
        "A peak is bigger than its neighbors. Return the index of a peak.",
      inputs: "nums = [1, 2, 3, 1]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [1, 2, 3, 1]",
          output: "2",
          explanation: "3 at index 2 is a peak.",
        },
      ],
    },
  ],
  "Day 40": [
    {
      question: "Remove Nth Node From End of List",
      explanation: "Delete the nth node counted from the end of a linked list.",
      inputs: "head = [1, 2, 3, 4, 5], n = 2",
      expectedOutput: "[1,2,3,5]",
      examples: [
        {
          input: "head = [1, 2, 3, 4, 5], n = 2",
          output: "[1,2,3,5]",
          explanation: "The second from the end is 4.",
        },
      ],
    },
    {
      question: "Reorder List Linking Sequence",
      explanation:
        "Rearrange a list as first, last, second, second last, and so on.",
      inputs: "head = [1, 2, 3, 4]",
      expectedOutput: "[1,4,2,3]",
      examples: [
        {
          input: "head = [1, 2, 3, 4]",
          output: "[1,4,2,3]",
          explanation: "The order becomes 1, 4, 2, 3.",
        },
      ],
    },
    {
      question: "Palindrome Linked List Confirmation",
      explanation: "Check whether a linked list reads the same both ways.",
      inputs: "head = [1, 2, 2, 1]",
      expectedOutput: "true",
      examples: [
        {
          input: "head = [1, 2, 2, 1]",
          output: "true",
          explanation: "Reversed, it is still 1, 2, 2, 1.",
        },
      ],
    },
  ],
  "Day 41": [
    {
      question: "Subarray Sum Equals K",
      explanation: "Count the continuous parts of the array whose sum is k.",
      inputs: "nums = [1, 1, 1], k = 2",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [1, 1, 1], k = 2",
          output: "2",
          explanation:
            "The first two and the last two numbers each add up to 2.",
        },
      ],
    },
    {
      question: "Maximum Subarray (Kadane's Algorithm)",
      explanation: "Find the largest sum of any continuous part of the array.",
      inputs: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
      expectedOutput: "6",
      examples: [
        {
          input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
          output: "6",
          explanation: "4 + -1 + 2 + 1 = 6.",
        },
      ],
    },
    {
      question: "Minimum Size Subarray Sum",
      explanation:
        "Find the shortest continuous part with sum at least target. Return 0 if none. All numbers are positive.",
      inputs: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
      expectedOutput: "2",
      examples: [
        {
          input: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
          output: "2",
          explanation: "[4, 3] has length 2.",
        },
      ],
    },
  ],
  "Day 42": [
    {
      question: "Palindromic Substrings Count",
      explanation:
        "Count all continuous parts that read the same both ways. Different positions count separately.",
      inputs: 's = "aaa"',
      expectedOutput: "6",
      examples: [
        {
          input: 's = "aaa"',
          output: "6",
          explanation: 'Three "a", two "aa" and one "aaa" = 6.',
        },
      ],
    },
    {
      question: "Longest Repeating Character Replacement",
      explanation:
        "You may change at most k letters. Find the longest part made of one repeated letter.",
      inputs: 's = "ABAB", k = 2',
      expectedOutput: "4",
      examples: [
        {
          input: 's = "ABAB", k = 2',
          output: "4",
          explanation: "Change both Bs to A to get AAAA.",
        },
      ],
    },
    {
      question: "Find All Anagrams in a String",
      explanation:
        "Return every start index in s where a rearrangement of p begins.",
      inputs: 's = "cbaebabacd", p = "abc"',
      expectedOutput: "[0,6]",
      examples: [
        {
          input: 's = "cbaebabacd", p = "abc"',
          output: "[0,6]",
          explanation: '"cba" starts at 0 and "bac" starts at 6.',
        },
      ],
    },
  ],
  "Day 43": [
    {
      question: "Surrounded Regions Capture",
      explanation:
        'Change every group of "O" that is fully surrounded by "X" into "X". Groups touching the border stay.',
      inputs: 'board = [["X","X","X"], ["X","O","X"], ["X","X","X"]]',
      expectedOutput: '[["X","X","X"],["X","X","X"],["X","X","X"]]',
      examples: [
        {
          input: 'board = [["X","X","X"], ["X","O","X"], ["X","X","X"]]',
          output: '[["X","X","X"],["X","X","X"],["X","X","X"]]',
          explanation: "The middle O is surrounded.",
        },
      ],
    },
    {
      question: "Islands and Treasure Distance",
      explanation:
        '0 is treasure, -1 is a wall, "INF" is empty land. Replace each empty cell with the steps to the nearest treasure (up, down, left, right).',
      inputs: 'grid = [["INF","-1","0"], ["INF","INF","INF"]]',
      expectedOutput: "[[4,-1,0],[3,2,1]]",
      examples: [
        {
          input: 'grid = [["INF","-1","0"], ["INF","INF","INF"]]',
          output: "[[4,-1,0],[3,2,1]]",
          explanation:
            "The top-left cell must go around the wall, which takes 4 steps.",
        },
      ],
    },
    {
      question: "Rotting Oranges Duration Analysis",
      explanation:
        "0 is empty, 1 is fresh, 2 is rotten. Each minute rot spreads to neighbors. Return minutes until none is fresh, or -1.",
      inputs: "grid = [[2,1,1], [1,1,0], [0,1,1]]",
      expectedOutput: "4",
      examples: [
        {
          input: "grid = [[2,1,1], [1,1,0], [0,1,1]]",
          output: "4",
          explanation: "The last orange rots in minute 4.",
        },
      ],
    },
  ],
  "Day 44": [
    {
      question: "Graph Valid Tree Verification",
      explanation:
        "Check whether the graph is a tree: all nodes connected and no loop.",
      inputs: "n = 5, edges = [[0,1], [0,2], [0,3], [1,4]]",
      expectedOutput: "true",
      examples: [
        {
          input: "n = 5, edges = [[0,1], [0,2], [0,3], [1,4]]",
          output: "true",
          explanation: "All 5 nodes are connected with 4 edges and no loop.",
        },
      ],
    },
    {
      question: "Number of Connected Components",
      explanation: "Count the separate groups of connected nodes.",
      inputs: "n = 5, edges = [[0,1], [1,2], [3,4]]",
      expectedOutput: "2",
      examples: [
        {
          input: "n = 5, edges = [[0,1], [1,2], [3,4]]",
          output: "2",
          explanation: "The groups are {0,1,2} and {3,4}.",
        },
      ],
    },
    {
      question: "Redundant Connection Discovery",
      explanation:
        "Edges are added one by one. Return the first edge that creates a loop.",
      inputs: "edges = [[1,2], [1,3], [2,3]]",
      expectedOutput: "[2,3]",
      examples: [
        {
          input: "edges = [[1,2], [1,3], [2,3]]",
          output: "[2,3]",
          explanation: "2 and 3 are already connected through 1.",
        },
      ],
    },
  ],
  "Day 45": [
    {
      question: "Minimum Cost to Connect Two Groups of Points",
      explanation:
        "cost[i][j] is the price to link point i of group 1 to point j of group 2. Every point needs at least one link. Find the lowest total.",
      inputs: "cost = [[15, 96], [36, 2]]",
      expectedOutput: "17",
      examples: [
        {
          input: "cost = [[15, 96], [36, 2]]",
          output: "17",
          explanation: "Link 0-0 (15) and 1-1 (2): total 17.",
        },
      ],
    },
    {
      question: "Number of Ways to Form a Target String Given a Dictionary",
      explanation:
        "All words have equal length. Build target letter by letter, each from a column further right than the last. Count the ways (modulo 1000000007).",
      inputs: 'words = ["acca", "bbbb", "caca"], target = "aba"',
      expectedOutput: "6",
      examples: [
        {
          input: 'words = ["acca", "bbbb", "caca"], target = "aba"',
          output: "6",
          explanation: "There are 6 different choices of columns and words.",
        },
      ],
    },
    {
      question: "Maximize Score After N Operations",
      explanation:
        "Do operations 1 to n. In operation i, pick two unused numbers and score i × their greatest common divisor. Find the best total.",
      inputs: "1) nums = [1, 2]   2) nums = [3, 4, 6, 8]",
      expectedOutput: "1\n11",
      examples: [
        {
          input: "1) nums = [1, 2]   2) nums = [3, 4, 6, 8]",
          output: "1\n11",
          explanation: "1) 1 × 1 = 1. 2) 1 × 3 + 2 × 4 = 11.",
        },
      ],
    },
    {
      question: "Optimal Account Balancing",
      explanation:
        "[from, to, amount] means 'from' gave money to 'to'. Find the fewest payments that settle all debts.",
      inputs: "transactions = [[0,1,10], [1,0,1], [1,2,5], [2,0,5]]",
      expectedOutput: "1",
      examples: [
        {
          input: "transactions = [[0,1,10], [1,0,1], [1,2,5], [2,0,5]]",
          output: "1",
          explanation:
            "Only person 1 owes person 0 (4), so one payment is enough.",
        },
      ],
    },
    {
      question: "Minimum Cost to Reach Destination in Time",
      explanation:
        "Roads are [a, b, minutes] and work both ways. Each visited city charges a fee, including the first. Reach the last city within maxTime with the lowest fees, or return -1.",
      inputs:
        "maxTime = 30, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,15]], fees = [5,1,2,20,20,3]",
      expectedOutput: "11",
      examples: [
        {
          input:
            "maxTime = 30, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,15]], fees = [5,1,2,20,20,3]",
          output: "11",
          explanation:
            "Path 0 → 1 → 2 → 5 takes 30 minutes and costs 5 + 1 + 2 + 3 = 11.",
        },
      ],
    },
  ],
};
