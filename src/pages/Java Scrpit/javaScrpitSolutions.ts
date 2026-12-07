import type { DayType } from "../Constants/DayType";

export interface Approach {
  name: string;
  timeComplexity: string;
  spaceComplexity: string;
  explanation: string;
  code: string;
}

export interface SolutionData {
  problem: string;
  link: string;
  approaches: Approach[];
}

// String.raw keeps backslashes (used in regex) exactly as written.
const js = String.raw;

export const javaScriptSolutions: Record<DayType, SolutionData[]> = {
  "Day 1": [
    {
      problem: "Array.prototype.map",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
      approaches: [
        {
          name: "Loop and Push",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Make an empty array. Visit each item, change it using cb, and put the result in the new array. The original array stays the same.",
          code: js`function map(nums, cb) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    result.push(cb(nums[i], i, nums));
  }
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(map([1, 2, 3], (x) => x * 2)));

// ----- Output -----
// [2,4,6]`,
        },
      ],
    },
    {
      problem: "Array.prototype.filter",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter",
      approaches: [
        {
          name: "Loop and Keep Matches",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Visit each item. If cb says true, keep it. If false, skip it.",
          code: js`function filter(nums, cb) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    if (cb(nums[i], i, nums)) result.push(nums[i]);
  }
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(filter([1, 2, 3, 4], (x) => x % 2 === 0)));

// ----- Output -----
// [2,4]`,
        },
      ],
    },
    {
      problem: "Array.prototype.reduce",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
      approaches: [
        {
          name: "Running Result",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Keep one running value (acc). For each item, cb combines acc with the item. If no starting value is given, use the first item.",
          code: js`function reduce(nums, cb, init) {
  let i = 0;
  let acc = init;
  if (arguments.length < 3) {
    if (nums.length === 0) throw new TypeError("Empty array with no initial value");
    acc = nums[0];
    i = 1;
  }
  for (; i < nums.length; i++) acc = cb(acc, nums[i], i, nums);
  return acc;
}

// ----- How to call -----
console.log(reduce([1, 2, 3, 4], (acc, x) => acc + x, 0));

// ----- Output -----
// 10`,
        },
      ],
    },
  ],
  "Day 2": [
    {
      problem: "Deep Clone Utility",
      link: "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone",
      approaches: [
        {
          name: "Built-in structuredClone",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Modern JavaScript can deep copy for you. It cannot copy functions.",
          code: js`function deepClone(obj) {
  return structuredClone(obj);
}

// ----- How to call -----
const obj = { a: 1, b: { c: 2 } };
const cloned = deepClone(obj);
console.log(JSON.stringify(cloned));
console.log(obj.b !== cloned.b);

// ----- Output -----
// {"a":1,"b":{"c":2}}
// true`,
        },
        {
          name: "Recursion (Interview Answer)",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "If the value is simple (number, string), return it. If it is an object or array, make a new one and copy every key using the same function. This version covers plain objects and arrays without circular links.",
          code: js`function deepClone(value) {
  if (value === null || typeof value !== "object") return value;
  const copy = Array.isArray(value) ? [] : {};
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key]);
  }
  return copy;
}

// ----- How to call -----
const obj = { a: 1, b: { c: 2 } };
const cloned = deepClone(obj);
console.log(JSON.stringify(cloned));
console.log(obj.b !== cloned.b);

// ----- Output -----
// {"a":1,"b":{"c":2}}
// true`,
        },
      ],
    },
    {
      problem: "Deep Equality Checker",
      link: "",
      approaches: [
        {
          name: "Recursive Compare",
          timeComplexity: "O(n)",
          spaceComplexity: "O(d), d = depth",
          explanation:
            "Two simple values must be the same. Two objects must have the same keys, and each key's value must also be deeply equal.",
          code: js`function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  return keys.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}

// ----- How to call -----
console.log(deepEqual({ a: [1, 2] }, { a: [1, 2] }));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Flatten Array with Depth Control",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat",
      approaches: [
        {
          name: "Recursion",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "If an item is an array and depth is more than 0, open it up (with depth - 1). Otherwise add the item as it is.",
          code: js`function flatten(arr, depth = 1) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(flatten([1, [2, [3]]], 1)));

// ----- Output -----
// [1,2,[3]]`,
        },
      ],
    },
  ],
  "Day 3": [
    {
      problem: "Debounce Function with Trailing Edge",
      link: "",
      approaches: [
        {
          name: "Reset the Timer",
          timeComplexity: "O(1) per call",
          spaceComplexity: "O(1)",
          explanation:
            "Every new call cancels the old timer and starts a new one. The function runs only after calls stop for 'delay' ms.",
          code: js`function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ----- How to call -----
const log = debounce((msg) => console.log("ran:", msg), 100);
log("first");
setTimeout(() => log("second"), 50);
setTimeout(() => log("third"), 80); // only this one runs

// ----- Output -----
// ran: third`,
        },
      ],
    },
    {
      problem: "Throttle Function",
      link: "",
      approaches: [
        {
          name: "Timestamp Check",
          timeComplexity: "O(1) per call",
          spaceComplexity: "O(1)",
          explanation:
            "Remember when the function last ran. Run again only if 'limit' ms have passed. Other calls are ignored.",
          code: js`function throttle(fn, limit) {
  let last = -Infinity;
  return function (...args) {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      return fn.apply(this, args);
    }
  };
}

// ----- How to call -----
const log = throttle((msg) => console.log("ran:", msg), 100);
log("call 1");
setTimeout(() => log("call 2"), 20);
setTimeout(() => log("call 3"), 50);
setTimeout(() => log("call 4"), 150);

// ----- Output -----
// ran: call 1
// ran: call 4`,
        },
      ],
    },
    {
      problem: "Multi-Argument Memoize Utility",
      link: "",
      approaches: [
        {
          name: "Cache with JSON Key",
          timeComplexity: "O(k) to build a key",
          spaceComplexity: "O(number of unique calls)",
          explanation:
            "Turn the arguments into a text key. If the key was seen before, return the saved answer. Works for JSON-friendly arguments.",
          code: js`function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn.apply(this, args));
    return cache.get(key);
  };
}

// ----- How to call -----
const add = memoize((a, b) => {
  console.log("computing...");
  return a + b;
});
console.log(add(1, 2));
console.log(add(1, 2)); // from cache

// ----- Output -----
// computing...
// 3
// 3`,
        },
      ],
    },
  ],
  "Day 4": [
    {
      problem: "Function.prototype.bind",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind",
      approaches: [
        {
          name: "Return a Wrapper",
          timeComplexity: "O(1)",
          spaceComplexity: "O(args)",
          explanation:
            "Return a new function that remembers 'this' and the first arguments, then calls the original later. (Does not handle use with 'new'.)",
          code: js`function bind(fn, ctx, ...preset) {
  return function (...later) {
    return fn.apply(ctx, [...preset, ...later]);
  };
}

// ----- How to call -----
const bound = bind(function (b) { return this.a + b; }, { a: 2 });
console.log(bound(3));

// ----- Output -----
// 5`,
        },
      ],
    },
    {
      problem: "Function.prototype.call",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call",
      approaches: [
        {
          name: "Temporary Method",
          timeComplexity: "O(args)",
          spaceComplexity: "O(args)",
          explanation:
            "Attach the function to the object for a moment, call it so 'this' is that object, then remove it.",
          code: js`function call(fn, ctx, ...args) {
  const target = ctx === null || ctx === undefined ? globalThis : Object(ctx);
  const key = Symbol("temp");
  target[key] = fn;
  try {
    return target[key](...args);
  } finally {
    delete target[key];
  }
}

// ----- How to call -----
console.log(call(function (b) { return this.a + b; }, { a: 5 }, 10));

// ----- Output -----
// 15`,
        },
      ],
    },
    {
      problem: "Dynamic Variable Currying",
      link: "",
      approaches: [
        {
          name: "Collect Until Enough",
          timeComplexity: "O(n^2) for n single-argument calls",
          spaceComplexity: "O(n)",
          explanation:
            "Keep collecting arguments. When you have as many as the function needs, or get an empty call (), run it.",
          code: js`function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...next) =>
      next.length === 0 ? fn.apply(this, args) : curried.apply(this, [...args, ...next]);
  };
}

// ----- How to call -----
const add = curry((a, b, c) => a + b + c);
console.log(add(1)(2)(3));
console.log(add(1, 2)(3));

// ----- Output -----
// 6
// 6`,
        },
      ],
    },
  ],
  "Day 5": [
    {
      problem: "Promisify Callbacks",
      link: "",
      approaches: [
        {
          name: "Wrap in a Promise",
          timeComplexity: "O(1)",
          spaceComplexity: "O(1)",
          explanation:
            "Add your own callback at the end. If it gets an error, reject. Otherwise resolve with the data.",
          code: js`function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, data) => (err ? reject(err) : resolve(data)));
    });
  };
}

// ----- How to call -----
function readData(path, cb) {
  setTimeout(() => cb(null, "data from " + path), 10);
}
promisify(readData)("file.txt").then((data) => console.log(data));

// ----- Output -----
// data from file.txt`,
        },
      ],
    },
    {
      problem: "Promise.all Polyfill",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all",
      approaches: [
        {
          name: "Count Finished Promises",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Save each result at its own index. When all are done, resolve. If any one fails, reject at once.",
          code: js`function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    const results = new Array(items.length);
    let done = 0;
    if (items.length === 0) return resolve(results);
    items.forEach((p, i) => {
      Promise.resolve(p).then((value) => {
        results[i] = value;
        if (++done === items.length) resolve(results);
      }, reject);
    });
  });
}

// ----- How to call -----
promiseAll([Promise.resolve(1), Promise.resolve(2), 3]).then((r) => console.log(JSON.stringify(r)));

// ----- Output -----
// [1,2,3]`,
        },
      ],
    },
    {
      problem: "Promise.allSettled Polyfill",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
      approaches: [
        {
          name: "Never Reject",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Turn every success or failure into a small report object, then wait for all reports.",
          code: js`function allSettled(promises) {
  return Promise.all(
    Array.from(promises, (p) =>
      Promise.resolve(p).then(
        (value) => ({ status: "fulfilled", value }),
        (reason) => ({ status: "rejected", reason })
      )
    )
  );
}

// ----- How to call -----
allSettled([Promise.resolve(1), Promise.reject("err")]).then((r) => console.log(JSON.stringify(r)));

// ----- Output -----
// [{"status":"fulfilled","value":1},{"status":"rejected","reason":"err"}]`,
        },
      ],
    },
  ],
  "Day 6": [
    {
      problem: "Promise.race Polyfill",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race",
      approaches: [
        {
          name: "First One Wins",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Listen to all promises. A promise can settle only once, so the first one to finish decides the answer.",
          code: js`function race(promises) {
  return new Promise((resolve, reject) => {
    for (const p of promises) Promise.resolve(p).then(resolve, reject);
  });
}

// ----- How to call -----
const wait = (ms, value) => new Promise((res) => setTimeout(() => res(value), ms));
race([wait(100, "slow"), wait(10, "fast")]).then((r) => console.log(r));

// ----- Output -----
// fast`,
        },
      ],
    },
    {
      problem: "Promise.any Polyfill",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any",
      approaches: [
        {
          name: "First Success Wins",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Resolve on the first success. Reject with AggregateError only if every promise fails.",
          code: js`function promiseAny(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    const errors = new Array(items.length);
    let failed = 0;
    const fail = () => reject(new AggregateError(errors, "All promises were rejected"));
    if (items.length === 0) return fail();
    items.forEach((p, i) => {
      Promise.resolve(p).then(resolve, (err) => {
        errors[i] = err;
        if (++failed === items.length) fail();
      });
    });
  });
}

// ----- How to call -----
promiseAny([Promise.reject("err"), Promise.resolve(2)]).then((r) => console.log(r));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Global clearAllTimeout Tracker",
      link: "",
      approaches: [
        {
          name: "Wrap setTimeout",
          timeComplexity: "O(n) to clear",
          spaceComplexity: "O(n)",
          explanation:
            "Replace setTimeout with your own version that saves every id. clearAllTimeout cancels all saved ids.",
          code: js`const ids = new Set();
const originalSetTimeout = globalThis.setTimeout;

globalThis.setTimeout = function (fn, delay, ...args) {
  const id = originalSetTimeout(() => {
    ids.delete(id);
    fn(...args);
  }, delay);
  ids.add(id);
  return id;
};

function clearAllTimeout() {
  ids.forEach((id) => clearTimeout(id));
  ids.clear();
}

// ----- How to call -----
setTimeout(() => console.log("A"), 50);
setTimeout(() => console.log("B"), 50);
clearAllTimeout();
console.log("cleared, so A and B never print");

// ----- Output -----
// cleared, so A and B never print`,
        },
      ],
    },
  ],
  "Day 7": [
    {
      problem: "Two Sum",
      link: "https://leetcode.com/problems/two-sum/",
      approaches: [
        {
          name: "Brute Force",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(1)",
          explanation:
            "Try every pair. If the two numbers add up to target, return their positions.",
          code: js`function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}

// ----- How to call -----
console.log(JSON.stringify(twoSum([3, 4, 5, 6], 7)));
console.log(JSON.stringify(twoSum([4, 5, 6], 10)));
console.log(JSON.stringify(twoSum([5, 5], 10)));

// ----- Output -----
// [0,1]
// [0,2]
// [0,1]`,
        },
        {
          name: "One-Pass Hash Map (Optimal)",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "For each number, you need (target - number). Check if you already saw it. Example: target 7, you see 3 (save it), then 4 needs 3, found.",
          code: js`function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

// ----- How to call -----
console.log(JSON.stringify(twoSum([3, 4, 5, 6], 7)));
console.log(JSON.stringify(twoSum([4, 5, 6], 10)));
console.log(JSON.stringify(twoSum([5, 5], 10)));

// ----- Output -----
// [0,1]
// [0,2]
// [0,1]`,
        },
      ],
    },
    {
      problem: "Valid Anagram",
      link: "https://leetcode.com/problems/valid-anagram/",
      approaches: [
        {
          name: "Sort Both",
          timeComplexity: "O(n log n)",
          spaceComplexity: "O(n)",
          explanation: "Anagrams look the same after sorting their letters.",
          code: js`function isAnagram(s, t) {
  const sort = (x) => x.split("").sort().join("");
  return sort(s) === sort(t);
}

// ----- How to call -----
console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("rat", "car"));

// ----- Output -----
// true
// false`,
        },
        {
          name: "Count Letters (Optimal)",
          timeComplexity: "O(n)",
          spaceComplexity: "O(k), k = different letters",
          explanation:
            "Count letters of s, then subtract letters of t. If a letter runs out, it is not an anagram.",
          code: js`function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  for (const c of t) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}

// ----- How to call -----
console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("rat", "car"));

// ----- Output -----
// true
// false`,
        },
      ],
    },
    {
      problem: "Group Anagrams",
      link: "https://leetcode.com/problems/group-anagrams/",
      approaches: [
        {
          name: "Sorted Word as Key",
          timeComplexity: "O(n * k log k)",
          spaceComplexity: "O(n * k)",
          explanation:
            "'eat', 'tea' and 'ate' all sort to 'aet'. Use that as the group name.",
          code: js`function groupAnagrams(strs) {
  const groups = new Map();
  for (const word of strs) {
    const key = word.split("").sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

// ----- How to call -----
console.log(JSON.stringify(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])));

// ----- Output -----
// [["eat","tea","ate"],["tan","nat"],["bat"]]`,
        },
      ],
    },
  ],
  "Day 8": [
    {
      problem: "Longest Substring Without Repeating Characters",
      link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
      approaches: [
        {
          name: "Brute Force",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(n)",
          explanation:
            "Start at each letter and move right until a letter repeats. Keep the longest length.",
          code: js`function lengthOfLongestSubstring(s) {
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const seen = new Set();
    for (let j = i; j < s.length && !seen.has(s[j]); j++) seen.add(s[j]);
    best = Math.max(best, seen.size);
  }
  return best;
}

// ----- How to call -----
console.log(lengthOfLongestSubstring("abcabcbb"));

// ----- Output -----
// 3`,
        },
        {
          name: "Sliding Window (Optimal)",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Keep a window with no repeats. When a letter repeats, move the left side just after its old position.",
          code: js`function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (last.has(c) && last.get(c) >= left) left = last.get(c) + 1;
    last.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// ----- How to call -----
console.log(lengthOfLongestSubstring("abcabcbb"));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Valid Parentheses",
      link: "https://leetcode.com/problems/valid-parentheses/",
      approaches: [
        {
          name: "Stack",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Push opening brackets. A closing bracket must match the last one pushed. At the end nothing should be left.",
          code: js`function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const c of s) {
    if (c in pairs) {
      if (stack.pop() !== pairs[c]) return false;
    } else {
      stack.push(c);
    }
  }
  return stack.length === 0;
}

// ----- How to call -----
console.log(isValid("()[]{}"));
console.log(isValid("(]"));

// ----- Output -----
// true
// false`,
        },
      ],
    },
    {
      problem: "Merge Two Sorted Lists",
      link: "https://leetcode.com/problems/merge-two-sorted-lists/",
      approaches: [
        {
          name: "Dummy Node",
          timeComplexity: "O(n + m)",
          spaceComplexity: "O(1)",
          explanation:
            "A list node is { val, next }. Always attach the smaller front node to the answer.",
          code: js`function mergeTwoLists(l1, l2) {
  const dummy = { val: 0, next: null };
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(JSON.stringify(toArray(mergeTwoLists(toList([1, 2, 4]), toList([1, 3, 4])))));

// ----- Output -----
// [1,1,2,3,4,4]`,
        },
      ],
    },
  ],
  "Day 9": [
    {
      problem: "Pub-Sub Event Emitter",
      link: "",
      approaches: [
        {
          name: "Map of Listeners",
          timeComplexity: "O(listeners) per emit",
          spaceComplexity: "O(listeners)",
          explanation:
            "Store a list of functions for each event name. on adds, off removes, emit calls them all.",
          code: js`class EventEmitter {
  events = new Map();
  on(name, fn) {
    if (!this.events.has(name)) this.events.set(name, new Set());
    this.events.get(name).add(fn);
    return () => this.off(name, fn);
  }
  off(name, fn) {
    this.events.get(name)?.delete(fn);
  }
  emit(name, ...args) {
    [...(this.events.get(name) || [])].forEach((fn) => fn(...args));
  }
}

// ----- How to call -----
const emitter = new EventEmitter();
emitter.on("greet", (msg) => console.log("got:", msg));
emitter.emit("greet", "hi");

// ----- Output -----
// got: hi`,
        },
      ],
    },
    {
      problem: "Async Tasks in Series",
      link: "",
      approaches: [
        {
          name: "await in a Loop",
          timeComplexity: "Sum of all task times",
          spaceComplexity: "O(n)",
          explanation:
            "await pauses the loop, so the next task starts only after the current one ends.",
          code: js`async function runInSeries(tasks) {
  const results = [];
  for (const task of tasks) results.push(await task());
  return results;
}

// ----- How to call -----
const task = (name, ms) => () =>
  new Promise((res) => setTimeout(() => { console.log(name, "done"); res(name); }, ms));
runInSeries([task("A", 50), task("B", 10)]).then((r) => console.log(JSON.stringify(r)));

// ----- Output -----
// A done
// B done
// ["A","B"]`,
        },
      ],
    },
    {
      problem: "Async Tasks with Concurrency Limits",
      link: "",
      approaches: [
        {
          name: "Worker Pool",
          timeComplexity: "O(n) task starts",
          spaceComplexity: "O(n)",
          explanation:
            "Start 'limit' workers. Each worker takes the next waiting task as soon as it finishes one. limit must be at least 1.",
          code: js`async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}

// ----- How to call -----
const task = (name, ms) => () =>
  new Promise((res) => {
    console.log(name, "start");
    setTimeout(() => res(name), ms);
  });
runWithLimit([task("t1", 30), task("t2", 60), task("t3", 10), task("t4", 10)], 2)
  .then((r) => console.log(JSON.stringify(r)));

// ----- Output -----
// t1 start
// t2 start
// t3 start
// t4 start
// ["t1","t2","t3","t4"]`,
        },
      ],
    },
  ],
  "Day 10": [
    {
      problem: "Reverse a Linked List",
      link: "https://leetcode.com/problems/reverse-linked-list/",
      approaches: [
        {
          name: "Iterative",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Walk the list and point each node back to the previous one.",
          code: js`function reverseList(head) {
  let prev = null;
  while (head) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(JSON.stringify(toArray(reverseList(toList([1, 2, 3, 4, 5])))));

// ----- Output -----
// [5,4,3,2,1]`,
        },
      ],
    },
    {
      problem: "Detect a Cycle in a Linked List",
      link: "https://leetcode.com/problems/linked-list-cycle/",
      approaches: [
        {
          name: "Slow and Fast Pointers",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "One pointer moves 1 step, the other 2. If there is a loop, they will meet.",
          code: js`function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

const head = toList([3, 2, 0, -4]);
head.next.next.next.next = head.next; // make a loop
console.log(hasCycle(head));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Find the Middle Node of a Linked List",
      link: "https://leetcode.com/problems/middle-of-the-linked-list/",
      approaches: [
        {
          name: "Slow and Fast Pointers",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "When the fast pointer reaches the end, the slow one is in the middle.",
          code: js`function middleNode(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(middleNode(toList([1, 2, 3, 4, 5])).val);

// ----- Output -----
// 3`,
        },
      ],
    },
  ],
  "Day 11": [
    {
      problem: "Container With Most Water",
      link: "https://leetcode.com/problems/container-with-most-water/",
      approaches: [
        {
          name: "Two Pointers",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Start with the widest container. Water = shorter line * width. Move the shorter line inward to look for a taller one.",
          code: js`function maxArea(height) {
  let l = 0;
  let r = height.length - 1;
  let best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}

// ----- How to call -----
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));

// ----- Output -----
// 49`,
        },
      ],
    },
    {
      problem: "3Sum",
      link: "https://leetcode.com/problems/3sum/",
      approaches: [
        {
          name: "Sort + Two Pointers",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(n) for the sorted copy",
          explanation:
            "Sort. Fix one number, then find two others with two pointers. Skip equal numbers to avoid repeated answers.",
          code: js`function threeSum(nums) {
  const a = [...nums].sort((x, y) => x - y);
  const result = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    let l = i + 1;
    let r = a.length - 1;
    while (l < r) {
      const sum = a[i] + a[l] + a[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        result.push([a[i], a[l], a[r]]);
        l++;
        r--;
        while (l < r && a[l] === a[l - 1]) l++;
      }
    }
  }
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(threeSum([-1, 0, 1, 2, -1, -4])));

// ----- Output -----
// [[-1,-1,2],[-1,0,1]]`,
        },
      ],
    },
    {
      problem: "Best Time to Buy and Sell Stock",
      link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
      approaches: [
        {
          name: "Track Lowest Price",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Remember the cheapest day so far. Each day, check the profit if you sell today.",
          code: js`function maxProfit(prices) {
  let low = Infinity;
  let best = 0;
  for (const price of prices) {
    low = Math.min(low, price);
    best = Math.max(best, price - low);
  }
  return best;
}

// ----- How to call -----
console.log(maxProfit([7, 1, 5, 3, 6, 4]));

// ----- Output -----
// 5`,
        },
      ],
    },
  ],
  "Day 12": [
    {
      problem: "Binary Search implementation",
      link: "https://leetcode.com/problems/binary-search/",
      approaches: [
        {
          name: "Halve the Range",
          timeComplexity: "O(log n)",
          spaceComplexity: "O(1)",
          explanation:
            "Look at the middle. If it is too small, search the right half, else the left half.",
          code: js`function search(nums, target) {
  let l = 0;
  let r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}

// ----- How to call -----
console.log(search([-1, 0, 3, 5, 9, 12], 9));

// ----- Output -----
// 4`,
        },
      ],
    },
    {
      problem: "Search in a Rotated Sorted Array",
      link: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
      approaches: [
        {
          name: "Find the Sorted Half",
          timeComplexity: "O(log n)",
          spaceComplexity: "O(1)",
          explanation:
            "One half is always sorted. If target is inside that half, search there, otherwise search the other half.",
          code: js`function searchRotated(nums, target) {
  let l = 0;
  let r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (nums[l] <= target && target < nums[m]) r = m - 1;
      else l = m + 1;
    } else {
      if (nums[m] < target && target <= nums[r]) l = m + 1;
      else r = m - 1;
    }
  }
  return -1;
}

// ----- How to call -----
console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));

// ----- Output -----
// 4`,
        },
      ],
    },
    {
      problem: "Find First and Last Position of Element in Sorted Array",
      link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
      approaches: [
        {
          name: "Two Binary Searches",
          timeComplexity: "O(log n)",
          spaceComplexity: "O(1)",
          explanation:
            "Find where target starts, then where target + 1 starts. Works for integers.",
          code: js`function searchRange(nums, target) {
  const lowerBound = (x) => {
    let l = 0;
    let r = nums.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (nums[m] < x) l = m + 1;
      else r = m;
    }
    return l;
  };
  const first = lowerBound(target);
  if (nums[first] !== target) return [-1, -1];
  return [first, lowerBound(target + 1) - 1];
}

// ----- How to call -----
console.log(JSON.stringify(searchRange([5, 7, 7, 8, 8, 10], 8)));

// ----- Output -----
// [3,4]`,
        },
      ],
    },
  ],
  "Day 13": [
    {
      problem: "Invert a Binary Tree",
      link: "https://leetcode.com/problems/invert-binary-tree/",
      approaches: [
        {
          name: "Recursive Swap",
          timeComplexity: "O(n)",
          spaceComplexity: "O(h), h = tree height",
          explanation:
            "A tree node is { val, left, right }. Swap left and right at every node.",
          code: js`function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(JSON.stringify(treeToArray(invertTree(toTree([4, 2, 7, 1, 3, 6, 9])))));

// ----- Output -----
// [4,7,2,9,6,3,1]`,
        },
      ],
    },
    {
      problem: "Maximum Depth of a Binary Tree",
      link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
      approaches: [
        {
          name: "Recursion",
          timeComplexity: "O(n)",
          spaceComplexity: "O(h)",
          explanation: "Depth is 1 plus the bigger depth of the two children.",
          code: js`function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(maxDepth(toTree([3, 9, 20, null, null, 15, 7])));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Validate a Binary Search Tree",
      link: "https://leetcode.com/problems/validate-binary-search-tree/",
      approaches: [
        {
          name: "Min and Max Limits",
          timeComplexity: "O(n)",
          spaceComplexity: "O(h)",
          explanation:
            "Every node must stay between a lowest and highest allowed value.",
          code: js`function isValidBST(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(isValidBST(toTree([2, 1, 3])));

// ----- Output -----
// true`,
        },
      ],
    },
  ],
  "Day 14": [
    {
      problem: "Binary Tree Level Order Traversal",
      link: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
      approaches: [
        {
          name: "Breadth-First Search",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Process the tree one level at a time. Children go into the next level.",
          code: js`function levelOrder(root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    result.push(level.map((n) => n.val));
    level = level.flatMap((n) => [n.left, n.right].filter(Boolean));
  }
  return result;
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(JSON.stringify(levelOrder(toTree([3, 9, 20, null, null, 15, 7]))));

// ----- Output -----
// [[3],[9,20],[15,7]]`,
        },
      ],
    },
    {
      problem: "Lowest Common Ancestor of a BST",
      link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
      approaches: [
        {
          name: "Follow the Split",
          timeComplexity: "O(h)",
          spaceComplexity: "O(1)",
          explanation:
            "If both values are smaller, go left. If both are bigger, go right. Otherwise this node is the answer.",
          code: js`function lowestCommonAncestor(root, p, q) {
  while (root) {
    if (p < root.val && q < root.val) root = root.left;
    else if (p > root.val && q > root.val) root = root.right;
    else return root;
  }
  return null;
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(lowestCommonAncestor(toTree([6, 2, 8, 0, 4, 7, 9]), 2, 8).val);

// ----- Output -----
// 6`,
        },
      ],
    },
    {
      problem: "Path Sum",
      link: "https://leetcode.com/problems/path-sum/",
      approaches: [
        {
          name: "Subtract While Going Down",
          timeComplexity: "O(n)",
          spaceComplexity: "O(h)",
          explanation:
            "Subtract each value from target. At a leaf, check if exactly zero is left.",
          code: js`function hasPathSum(root, target) {
  if (!root) return false;
  const left = target - root.val;
  if (!root.left && !root.right) return left === 0;
  return hasPathSum(root.left, left) || hasPathSum(root.right, left);
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(hasPathSum(toTree([5, 4, 8, 11, null, 13, 4, 7, 2]), 22));

// ----- Output -----
// true`,
        },
      ],
    },
  ],
  "Day 15": [
    {
      problem: "Merge Intervals",
      link: "https://leetcode.com/problems/merge-intervals/",
      approaches: [
        {
          name: "Sort Then Merge",
          timeComplexity: "O(n log n)",
          spaceComplexity: "O(n)",
          explanation:
            "Sort by start. If an interval overlaps the last one, stretch the last one.",
          code: js`function merge(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const result = [];
  for (const [start, end] of sorted) {
    const last = result[result.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(merge([[1, 3], [2, 6], [8, 10], [15, 18]])));

// ----- Output -----
// [[1,6],[8,10],[15,18]]`,
        },
      ],
    },
    {
      problem: "Insert Interval",
      link: "https://leetcode.com/problems/insert-interval/",
      approaches: [
        {
          name: "One Pass",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Add intervals before the new one, merge the overlapping ones, then add the rest.",
          code: js`function insert(intervals, newInterval) {
  const result = [];
  let [start, end] = newInterval;
  let i = 0;
  while (i < intervals.length && intervals[i][1] < start) result.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);
  return result.concat(intervals.slice(i));
}

// ----- How to call -----
console.log(JSON.stringify(insert([[1, 3], [6, 9]], [2, 5])));

// ----- Output -----
// [[1,5],[6,9]]`,
        },
      ],
    },
    {
      problem: "Non-overlapping Intervals",
      link: "https://leetcode.com/problems/non-overlapping-intervals/",
      approaches: [
        {
          name: "Greedy by End",
          timeComplexity: "O(n log n)",
          spaceComplexity: "O(n)",
          explanation:
            "Keep intervals that end earliest. Count the ones that overlap and must be removed.",
          code: js`function eraseOverlapIntervals(intervals) {
  let end = -Infinity;
  let removed = 0;
  for (const [s, e] of [...intervals].sort((a, b) => a[1] - b[1])) {
    if (s >= end) end = e;
    else removed++;
  }
  return removed;
}

// ----- How to call -----
console.log(eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]));

// ----- Output -----
// 1`,
        },
      ],
    },
  ],
  "Day 16": [
    {
      problem: "Climbing Stairs",
      link: "https://leetcode.com/problems/climbing-stairs/",
      approaches: [
        {
          name: "Fibonacci",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Ways to reach a step = ways to reach the previous step + the one before it.",
          code: js`function climbStairs(n) {
  let a = 1;
  let b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

// ----- How to call -----
console.log(climbStairs(3));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Coin Change",
      link: "https://leetcode.com/problems/coin-change/",
      approaches: [
        {
          name: "Dynamic Programming",
          timeComplexity: "O(amount * coins)",
          spaceComplexity: "O(amount)",
          explanation:
            "dp[x] is the fewest coins to make x. Build it from 0 upward.",
          code: js`function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let x = 1; x <= amount; x++) {
    for (const c of coins) if (c <= x) dp[x] = Math.min(dp[x], dp[x - c] + 1);
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

// ----- How to call -----
console.log(coinChange([1, 2, 5], 11));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "House Robber",
      link: "https://leetcode.com/problems/house-robber/",
      approaches: [
        {
          name: "Rob or Skip",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "At each house choose the better: skip it, or rob it and add the best from two houses back.",
          code: js`function rob(nums) {
  let twoBack = 0;
  let oneBack = 0;
  for (const n of nums) [twoBack, oneBack] = [oneBack, Math.max(oneBack, twoBack + n)];
  return oneBack;
}

// ----- How to call -----
console.log(rob([1, 2, 3, 1]));

// ----- Output -----
// 4`,
        },
      ],
    },
  ],
  "Day 17": [
    {
      problem: "Longest Common Subsequence",
      link: "https://leetcode.com/problems/longest-common-subsequence/",
      approaches: [
        {
          name: "2D Table",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "If letters match, add 1 to the diagonal value. Otherwise take the bigger neighbour.",
          code: js`function longestCommonSubsequence(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

// ----- How to call -----
console.log(longestCommonSubsequence("abcde", "ace"));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Word Break",
      link: "https://leetcode.com/problems/word-break/",
      approaches: [
        {
          name: "Dynamic Programming",
          timeComplexity: "O(n^2) substring checks",
          spaceComplexity: "O(n)",
          explanation:
            "ok[i] is true if the first i letters can be split into dictionary words.",
          code: js`function wordBreak(s, dict) {
  const words = new Set(dict);
  const ok = [true];
  for (let i = 1; i <= s.length; i++) {
    ok[i] = false;
    for (let j = 0; j < i && !ok[i]; j++) ok[i] = ok[j] && words.has(s.slice(j, i));
  }
  return ok[s.length];
}

// ----- How to call -----
console.log(wordBreak("leetcode", ["leet", "code"]));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Unique Paths in a Grid",
      link: "https://leetcode.com/problems/unique-paths/",
      approaches: [
        {
          name: "One Row Table",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(n)",
          explanation:
            "Paths to a cell = paths from above + paths from the left.",
          code: js`function uniquePaths(m, n) {
  const row = Array(n).fill(1);
  for (let i = 1; i < m; i++) for (let j = 1; j < n; j++) row[j] += row[j - 1];
  return row[n - 1];
}

// ----- How to call -----
console.log(uniquePaths(3, 7));

// ----- Output -----
// 28`,
        },
      ],
    },
  ],
  "Day 18": [
    {
      problem: "Number of Islands",
      link: "https://leetcode.com/problems/number-of-islands/",
      approaches: [
        {
          name: "Depth-First Search",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "When you find land, count 1 and sink the whole island so it is not counted again.",
          code: js`function numIslands(grid) {
  const g = grid.map((row) => [...row]);
  const sink = (r, c) => {
    if (g[r]?.[c] !== "1") return;
    g[r][c] = "0";
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  };
  let count = 0;
  for (let r = 0; r < g.length; r++) {
    for (let c = 0; c < g[0].length; c++) {
      if (g[r][c] === "1") { count++; sink(r, c); }
    }
  }
  return count;
}

// ----- How to call -----
console.log(numIslands([["1", "1", "0"], ["1", "1", "0"], ["0", "0", "1"]]));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Clone Graph",
      link: "https://leetcode.com/problems/clone-graph/",
      approaches: [
        {
          name: "DFS with Map",
          timeComplexity: "O(V + E)",
          spaceComplexity: "O(V)",
          explanation:
            "A graph node is { val, neighbors }. A map remembers copies, so loops do not repeat forever.",
          code: js`function cloneGraph(node, copies = new Map()) {
  if (!node) return null;
  if (copies.has(node)) return copies.get(node);
  const copy = { val: node.val, neighbors: [] };
  copies.set(node, copy);
  copy.neighbors = node.neighbors.map((n) => cloneGraph(n, copies));
  return copy;
}

// ----- How to call -----
const a = { val: 1, neighbors: [] };
const b = { val: 2, neighbors: [a] };
a.neighbors.push(b);
const copy = cloneGraph(a);
console.log(copy !== a, copy.val, copy.neighbors[0].val);

// ----- Output -----
// true 1 2`,
        },
      ],
    },
    {
      problem: "Course Schedule",
      link: "https://leetcode.com/problems/course-schedule/",
      approaches: [
        {
          name: "Topological Sort",
          timeComplexity: "O(V + E)",
          spaceComplexity: "O(V + E)",
          explanation:
            "Take courses with no pending prerequisite. If all can be taken, there is no cycle.",
          code: js`function canFinish(numCourses, prerequisites) {
  const next = Array.from({ length: numCourses }, () => []);
  const need = Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) { next[pre].push(course); need[course]++; }
  const queue = need.flatMap((n, i) => (n === 0 ? [i] : []));
  for (let i = 0; i < queue.length; i++) {
    for (const c of next[queue[i]]) if (--need[c] === 0) queue.push(c);
  }
  return queue.length === numCourses;
}

// ----- How to call -----
console.log(canFinish(2, [[1, 0], [0, 1]]));
console.log(canFinish(2, [[1, 0]]));

// ----- Output -----
// false
// true`,
        },
      ],
    },
  ],
  "Day 19": [
    {
      problem: "Pipe Function",
      link: "",
      approaches: [
        {
          name: "reduce Left to Right",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "The output of one function becomes the input of the next.",
          code: js`const pipe = (...funcs) => (input) => funcs.reduce((value, fn) => fn(value), input);

// ----- How to call -----
console.log(pipe((x) => x + 1, (x) => x * 2)(5));

// ----- Output -----
// 12`,
        },
      ],
    },
    {
      problem: "Compose Function",
      link: "",
      approaches: [
        {
          name: "reduceRight",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Same as pipe, but runs from the last function to the first.",
          code: js`const compose = (...funcs) => (input) => funcs.reduceRight((value, fn) => fn(value), input);

// ----- How to call -----
console.log(compose((x) => x + 1, (x) => x * 2)(5));

// ----- Output -----
// 11`,
        },
      ],
    },
    {
      problem: "Custom JSON.stringify Polyfill",
      link: "",
      approaches: [
        {
          name: "Recursion by Type",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Handle each type separately. This simple version skips toJSON, circular links and BigInt.",
          code: js`function stringify(v) {
  if (v === null) return "null";
  if (typeof v === "string") return JSON.stringify(v); // handles escaping
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : "null";
  if (typeof v === "boolean") return String(v);
  if (typeof v !== "object") return undefined;
  if (Array.isArray(v)) return "[" + v.map((x) => stringify(x) ?? "null").join(",") + "]";
  const parts = Object.keys(v)
    .filter((k) => stringify(v[k]) !== undefined)
    .map((k) => JSON.stringify(k) + ":" + stringify(v[k]));
  return "{" + parts.join(",") + "}";
}

// ----- How to call -----
console.log(stringify({ a: "hi", b: [1] }));

// ----- Output -----
// {"a":"hi","b":[1]}`,
        },
      ],
    },
  ],
  "Day 20": [
    {
      problem: "Custom Object.create Polyfill",
      link: "",
      approaches: [
        {
          name: "Empty Constructor",
          timeComplexity: "O(1)",
          spaceComplexity: "O(1)",
          explanation:
            "Make a temporary function, set its prototype to proto, and create an object from it. (null proto is not covered.)",
          code: js`function create(proto) {
  function F() {}
  F.prototype = proto;
  return new F();
}

// ----- How to call -----
const obj = create({ greet: () => "hi" });
console.log(obj.greet());

// ----- Output -----
// hi`,
        },
      ],
    },
    {
      problem: "Array Chunking Utility",
      link: "",
      approaches: [
        {
          name: "Slice in Steps",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Move forward 'size' items at a time and cut that piece. size must be at least 1.",
          code: js`function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(chunk([1, 2, 3, 4, 5], 2)));

// ----- Output -----
// [[1,2],[3,4],[5]]`,
        },
      ],
    },
    {
      problem: "Safe Object Property Getter",
      link: "",
      approaches: [
        {
          name: "Walk the Path",
          timeComplexity: "O(k), k = path parts",
          spaceComplexity: "O(k)",
          explanation:
            "Go one key at a time. ?. stops safely if something is missing.",
          code: js`function get(obj, path) {
  return path.split(".").reduce((current, key) => current?.[key], obj);
}

// ----- How to call -----
console.log(get({ a: { b: 2 } }, "a.b"));
console.log(get({ a: { b: 2 } }, "a.c.d"));

// ----- Output -----
// 2
// undefined`,
        },
      ],
    },
  ],
  "Day 21": [
    {
      problem: "Array.prototype.flat Polyfill",
      link: "",
      approaches: [
        {
          name: "Recursive reduce",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation: "Open nested arrays while depth is above 0.",
          code: js`function flat(arr, depth = 1) {
  return arr.reduce(
    (out, x) => out.concat(Array.isArray(x) && depth > 0 ? flat(x, depth - 1) : [x]),
    []
  );
}

// ----- How to call -----
console.log(JSON.stringify(flat([1, [2, [3]]], Infinity)));

// ----- Output -----
// [1,2,3]`,
        },
      ],
    },
    {
      problem: "Array.prototype.reduceRight Polyfill",
      link: "",
      approaches: [
        {
          name: "Loop Backwards",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation: "Same idea as reduce, but start from the last item.",
          code: js`function reduceRight(arr, cb, init) {
  let i = arr.length - 1;
  let acc = init;
  if (arguments.length < 3) {
    if (i < 0) throw new TypeError("Empty array with no initial value");
    acc = arr[i--];
  }
  for (; i >= 0; i--) acc = cb(acc, arr[i], i, arr);
  return acc;
}

// ----- How to call -----
console.log(reduceRight(["a", "b", "c"], (acc, x) => acc + x, ""));

// ----- Output -----
// cba`,
        },
      ],
    },
    {
      problem: "Array Intersection Tracker",
      link: "https://leetcode.com/problems/intersection-of-two-arrays-ii/",
      approaches: [
        {
          name: "Count Map",
          timeComplexity: "O(n + m)",
          spaceComplexity: "O(n)",
          explanation:
            "Count items of the first array. Take an item from the second only while its count is above 0.",
          code: js`function intersect(a, b) {
  const count = new Map();
  for (const x of a) count.set(x, (count.get(x) || 0) + 1);
  return b.filter((x) => {
    if (!count.get(x)) return false;
    count.set(x, count.get(x) - 1);
    return true;
  });
}

// ----- How to call -----
console.log(JSON.stringify(intersect([1, 2, 2, 1], [2, 2])));

// ----- Output -----
// [2,2]`,
        },
      ],
    },
  ],
  "Day 22": [
    {
      problem: "URL Query String Parser",
      link: "",
      approaches: [
        {
          name: "URLSearchParams",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "The built-in class reads and decodes the query text. For repeated keys the last one wins.",
          code: js`function parseQuery(str) {
  return Object.fromEntries(new URLSearchParams(str));
}

// ----- How to call -----
console.log(JSON.stringify(parseQuery("?name=gemini&role=peer&tag=ai")));

// ----- Output -----
// {"name":"gemini","role":"peer","tag":"ai"}`,
        },
      ],
    },
    {
      problem: "Proxy Negative Indexing Wrapper",
      link: "",
      approaches: [
        {
          name: "Proxy get Trap",
          timeComplexity: "O(1)",
          spaceComplexity: "O(1)",
          explanation: "If the index is negative, add the array length to it.",
          code: js`function negativeArray(arr) {
  return new Proxy(arr, {
    get(target, prop, receiver) {
      if (typeof prop === "string" && /^-\d+$/.test(prop)) prop = String(target.length + Number(prop));
      return Reflect.get(target, prop, receiver);
    },
  });
}

// ----- How to call -----
console.log(negativeArray([1, 2, 3])[-1]);

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "String Template Substitution Engine",
      link: "",
      approaches: [
        {
          name: "Regex Replace",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Find each {{name}} and put the matching value. Unknown names stay unchanged.",
          code: js`function render(tpl, data) {
  return tpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => (key in data ? String(data[key]) : match));
}

// ----- How to call -----
console.log(render("Hello {{name}}", { name: "World" }));

// ----- Output -----
// Hello World`,
        },
      ],
    },
  ],
  "Day 23": [
    {
      problem: "Fetch Request Auto-Retry Logic",
      link: "",
      approaches: [
        {
          name: "Retry Loop",
          timeComplexity: "O(retries)",
          spaceComplexity: "O(1)",
          explanation:
            "Try once, then retry up to 'retries' times. fetch does not throw on HTTP errors, so check response.ok inside fn.",
          code: js`async function withRetry(fn, retries = 3) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= retries) throw error;
    }
  }
}

// ----- How to call -----
let tries = 0;
const flaky = async () => {
  tries++;
  console.log("try", tries);
  if (tries < 3) throw new Error("network error");
  return "success";
};
withRetry(flaky, 3).then((r) => console.log(r));

// ----- Output -----
// try 1
// try 2
// try 3
// success`,
        },
      ],
    },
    {
      problem: "Minimal Redux Store Clone",
      link: "",
      approaches: [
        {
          name: "Closure Store",
          timeComplexity: "O(listeners) per dispatch",
          spaceComplexity: "O(listeners)",
          explanation:
            "State changes only through dispatch. The reducer makes the new state, then listeners are told.",
          code: js`function createStore(reducer, state) {
  const listeners = new Set();
  const store = {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      listeners.forEach((fn) => fn());
      return action;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
  store.dispatch({ type: "@@INIT" });
  return store;
}

// ----- How to call -----
const reducer = (state, action) => (action.type === "INC" ? state + 1 : state);
const store = createStore(reducer, 0);
store.dispatch({ type: "INC" });
console.log(store.getState());

// ----- Output -----
// 1`,
        },
      ],
    },
    {
      problem: "Virtual DOM Element Rendering Engine",
      link: "",
      approaches: [
        {
          name: "Recursive Create",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Text becomes a text node. Objects become elements, then their children are added. Runs in a browser.",
          code: js`function renderNode(node) {
  if (typeof node === "string" || typeof node === "number") return document.createTextNode(String(node));
  const el = document.createElement(node.type);
  Object.assign(el, node.props);
  (node.children || []).forEach((child) => el.appendChild(renderNode(child)));
  return el;
}

// ----- How to call -----
// Run this one in the browser console
const el = renderNode({ type: "div", props: { className: "box" }, children: ["Hi"] });
console.log(el.outerHTML);

// ----- Output -----
// <div class="box">Hi</div>`,
        },
      ],
    },
  ],
  "Day 24": [
    {
      problem: "Sudoku Board Validation",
      link: "https://leetcode.com/problems/valid-sudoku/",
      approaches: [
        {
          name: "One Set",
          timeComplexity: "O(81)",
          spaceComplexity: "O(81)",
          explanation:
            'Save a note for each number\'s row, column and box. A repeated note means invalid. Empty cell is ".".',
          code: js`function isValidSudoku(board) {
  const seen = new Set();
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (v === ".") continue;
      const keys = ["r" + r + ":" + v, "c" + c + ":" + v, "b" + Math.floor(r / 3) + Math.floor(c / 3) + ":" + v];
      if (keys.some((k) => seen.has(k))) return false;
      keys.forEach((k) => seen.add(k));
    }
  }
  return true;
}

// ----- How to call -----
const board = Array.from({ length: 9 }, () => Array(9).fill("."));
board[0][0] = "5";
console.log(isValidSudoku(board));
board[0][8] = "5"; // same row again
console.log(isValidSudoku(board));

// ----- Output -----
// true
// false`,
        },
      ],
    },
    {
      problem: "Spiral Matrix Generator",
      link: "https://leetcode.com/problems/spiral-matrix/",
      approaches: [
        {
          name: "Peel the Layers",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "Take the top row, then turn the remaining matrix counter-clockwise and repeat.",
          code: js`function spiralOrder(matrix) {
  const result = [];
  let m = matrix.map((row) => [...row]);
  while (m.length) {
    result.push(...m.shift());
    if (m.length) m = m[0].map((_, i) => m.map((row) => row[row.length - 1 - i]));
  }
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]])));

// ----- Output -----
// [1,2,3,6,9,8,7,4,5]`,
        },
      ],
    },
    {
      problem: "Rotate 2D Matrix Clockwise",
      link: "https://leetcode.com/problems/rotate-image/",
      approaches: [
        {
          name: "Reverse and Transpose",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(n^2)",
          explanation:
            "Take each column from left to right and read it from bottom to top. It becomes a new row.",
          code: js`function rotateClockwise(matrix) {
  return matrix[0].map((_, c) => matrix.map((row) => row[c]).reverse());
}

// ----- How to call -----
console.log(JSON.stringify(rotateClockwise([[1, 2], [3, 4]])));

// ----- Output -----
// [[3,1],[4,2]]`,
        },
      ],
    },
  ],
  "Day 25": [
    {
      problem: "Longest Palindromic Substring",
      link: "https://leetcode.com/problems/longest-palindromic-substring/",
      approaches: [
        {
          name: "Expand from Center",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(1)",
          explanation:
            "Treat every position as a middle and grow both sides while letters match.",
          code: js`function longestPalindrome(s) {
  let best = "";
  for (let i = 0; i < s.length; i++) {
    for (let [l, r] of [[i, i], [i, i + 1]]) {
      while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
      if (r - l - 1 > best.length) best = s.slice(l + 1, r);
    }
  }
  return best;
}

// ----- How to call -----
console.log(longestPalindrome("babad"));

// ----- Output -----
// bab`,
        },
      ],
    },
    {
      problem: "String Search Engine",
      link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
      approaches: [
        {
          name: "Check Every Start",
          timeComplexity: "O(n * m)",
          spaceComplexity: "O(1)",
          explanation: "At each start position compare letters one by one.",
          code: js`function strStr(haystack, needle) {
  for (let i = 0; i + needle.length <= haystack.length; i++) {
    let j = 0;
    while (j < needle.length && haystack[i + j] === needle[j]) j++;
    if (j === needle.length) return i;
  }
  return -1;
}

// ----- How to call -----
console.log(strStr("sadbutsad", "sad"));

// ----- Output -----
// 0`,
        },
      ],
    },
    {
      problem: "String Compression Utility",
      link: "",
      approaches: [
        {
          name: "Count Runs",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Count repeated letters. Return the original if the new text is not shorter.",
          code: js`function compress(s) {
  let out = "";
  let count = 1;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === s[i + 1]) count++;
    else { out += s[i] + count; count = 1; }
  }
  return out.length < s.length ? out : s;
}

// ----- How to call -----
console.log(compress("aabcccccaaa"));

// ----- Output -----
// a2b1c5a3`,
        },
      ],
    },
  ],
  "Day 26": [
    {
      problem: "Power Set Subsets Generation",
      link: "https://leetcode.com/problems/subsets/",
      approaches: [
        {
          name: "Add One Number at a Time",
          timeComplexity: "O(n * 2^n)",
          spaceComplexity: "O(n * 2^n)",
          explanation:
            "For each number, copy all existing subsets and add the number to the copies.",
          code: js`function subsets(nums) {
  let result = [[]];
  for (const n of nums) result = result.concat(result.map((s) => [...s, n]));
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(subsets([1, 2, 3])));

// ----- Output -----
// [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]`,
        },
      ],
    },
    {
      problem: "Integer Array Permutations",
      link: "https://leetcode.com/problems/permutations/",
      approaches: [
        {
          name: "Backtracking",
          timeComplexity: "O(n * n!)",
          spaceComplexity: "O(n * n!)",
          explanation:
            "Pick one number as first, then arrange the rest the same way. Numbers are distinct.",
          code: js`function permute(nums) {
  if (nums.length <= 1) return [[...nums]];
  return nums.flatMap((n, i) =>
    permute([...nums.slice(0, i), ...nums.slice(i + 1)]).map((rest) => [n, ...rest])
  );
}

// ----- How to call -----
console.log(JSON.stringify(permute([1, 2])));

// ----- Output -----
// [[1,2],[2,1]]`,
        },
      ],
    },
    {
      problem: "Combination Sum Finder",
      link: "https://leetcode.com/problems/combination-sum/",
      approaches: [
        {
          name: "Backtracking",
          timeComplexity: "Exponential",
          spaceComplexity: "O(target / smallest)",
          explanation:
            "Choose a number, reduce target, and allow the same number again. Candidates are positive and distinct.",
          code: js`function combinationSum(candidates, target) {
  const result = [];
  const path = [];
  (function go(start, left) {
    if (left === 0) return result.push([...path]);
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > left) continue;
      path.push(candidates[i]);
      go(i, left - candidates[i]);
      path.pop();
    }
  })(0, target);
  return result;
}

// ----- How to call -----
console.log(JSON.stringify(combinationSum([2, 3, 6, 7], 7)));

// ----- Output -----
// [[2,2,3],[7]]`,
        },
      ],
    },
  ],
  "Day 27": [
    {
      problem: "Least Recently Used (LRU) Cache",
      link: "https://leetcode.com/problems/lru-cache/",
      approaches: [
        {
          name: "Map Order",
          timeComplexity: "O(1)",
          spaceComplexity: "O(capacity)",
          explanation:
            "A Map remembers insert order. Re-insert a key when used, so the first key is always the oldest.",
          code: js`class LRUCache {
  map = new Map();
  constructor(capacity) { this.capacity = capacity; }
  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }
  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value);
  }
}

// ----- How to call -----
const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log(cache.get(1));
cache.put(3, 3); // removes key 2
console.log(cache.get(2));

// ----- Output -----
// 1
// -1`,
        },
      ],
    },
    {
      problem: "Min Stack Design",
      link: "https://leetcode.com/problems/min-stack/",
      approaches: [
        {
          name: "Store Minimum with Each Item",
          timeComplexity: "O(1)",
          spaceComplexity: "O(n)",
          explanation:
            "Every entry also saves the smallest value up to that point.",
          code: js`class MinStack {
  items = [];
  push(v) { this.items.push([v, Math.min(v, this.getMin() ?? v)]); }
  pop() { return this.items.pop()?.[0]; }
  top() { return this.items.at(-1)?.[0]; }
  getMin() { return this.items.at(-1)?.[1]; }
}

// ----- How to call -----
const s = new MinStack();
s.push(5);
s.push(3);
s.push(7);
console.log(s.getMin());

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Queue Using Stacks",
      link: "https://leetcode.com/problems/implement-queue-using-stacks/",
      approaches: [
        {
          name: "Two Stacks",
          timeComplexity: "O(1) average",
          spaceComplexity: "O(n)",
          explanation:
            "Push into 'input'. When 'output' is empty, move everything over, which reverses the order.",
          code: js`class MyQueue {
  input = [];
  output = [];
  enqueue(v) { this.input.push(v); }
  dequeue() {
    if (!this.output.length) while (this.input.length) this.output.push(this.input.pop());
    return this.output.pop();
  }
}

// ----- How to call -----
const q = new MyQueue();
q.enqueue(1);
q.enqueue(2);
console.log(q.dequeue());

// ----- Output -----
// 1`,
        },
      ],
    },
  ],
  "Day 28": [
    {
      problem: "Kth Largest Element in an Array",
      link: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
      approaches: [
        {
          name: "Sort (Easy)",
          timeComplexity: "O(n log n)",
          spaceComplexity: "O(n)",
          explanation: "Sort from big to small and take position k - 1.",
          code: js`function findKthLargest(nums, k) {
  return [...nums].sort((a, b) => b - a)[k - 1];
}

// ----- How to call -----
console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));

// ----- Output -----
// 5`,
        },
        {
          name: "Quickselect",
          timeComplexity: "O(n) average",
          spaceComplexity: "O(n)",
          explanation:
            "Split numbers into bigger, equal and smaller than a pivot. Search only the group that holds the answer.",
          code: js`function quickSelect(nums, k) {
  const p = nums[Math.floor(Math.random() * nums.length)];
  const big = nums.filter((x) => x > p);
  const same = nums.filter((x) => x === p).length;
  if (k <= big.length) return quickSelect(big, k);
  if (k <= big.length + same) return p;
  return quickSelect(nums.filter((x) => x < p), k - big.length - same);
}

// ----- How to call -----
console.log(quickSelect([3, 2, 1, 5, 6, 4], 2));

// ----- Output -----
// 5`,
        },
      ],
    },
    {
      problem: "Top K Frequent Elements",
      link: "https://leetcode.com/problems/top-k-frequent-elements/",
      approaches: [
        {
          name: "Bucket Sort",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Count each number, put it in a bucket by its count, then read from the highest bucket.",
          code: js`function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [n, c] of count) buckets[c].push(n);
  return buckets.reverse().flat().slice(0, k);
}

// ----- How to call -----
console.log(JSON.stringify(topKFrequent([1, 1, 1, 2, 2, 3], 2)));

// ----- Output -----
// [1,2]`,
        },
      ],
    },
    {
      problem: "Merge K Sorted Lists",
      link: "https://leetcode.com/problems/merge-k-sorted-lists/",
      approaches: [
        {
          name: "Divide and Conquer (arrays)",
          timeComplexity: "O(N log k)",
          spaceComplexity: "O(N log k)",
          explanation:
            "Merge two lists at a time, halving the number of lists. This uses arrays like the sample.",
          code: js`function mergeKLists(lists) {
  if (lists.length <= 1) return lists[0] ? [...lists[0]] : [];
  const mid = lists.length >> 1;
  const a = mergeKLists(lists.slice(0, mid));
  const b = mergeKLists(lists.slice(mid));
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return out.concat(a.slice(i), b.slice(j));
}

// ----- How to call -----
console.log(JSON.stringify(mergeKLists([[1, 4, 5], [1, 3, 4], [2, 6]])));

// ----- Output -----
// [1,1,2,3,4,4,5,6]`,
        },
      ],
    },
  ],
  "Day 29": [
    {
      problem: "Longest Consecutive Sequence",
      link: "https://leetcode.com/problems/longest-consecutive-sequence/",
      approaches: [
        {
          name: "Set",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Start counting only at numbers that have no number just before them.",
          code: js`function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (set.has(n - 1)) continue;
    let len = 1;
    while (set.has(n + len)) len++;
    best = Math.max(best, len);
  }
  return best;
}

// ----- How to call -----
console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));

// ----- Output -----
// 4`,
        },
      ],
    },
    {
      problem: "Product of Array Except Self",
      link: "https://leetcode.com/problems/product-of-array-except-self/",
      approaches: [
        {
          name: "Left and Right Passes",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1) extra",
          explanation:
            "Multiply everything on the left, then everything on the right.",
          code: js`function productExceptSelf(nums) {
  const out = [];
  let left = 1;
  for (let i = 0; i < nums.length; i++) { out[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }
  return out;
}

// ----- How to call -----
console.log(JSON.stringify(productExceptSelf([1, 2, 3, 4])));

// ----- Output -----
// [24,12,8,6]`,
        },
      ],
    },
    {
      problem: "Minimum Window Substring",
      link: "https://leetcode.com/problems/minimum-window-substring/",
      approaches: [
        {
          name: "Sliding Window",
          timeComplexity: "O(n + m)",
          spaceComplexity: "O(k)",
          explanation:
            "Grow the window until it has all letters of t, then shrink it from the left.",
          code: js`function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length;
  let left = 0;
  let best = "";
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need.get(c) > 0) missing--;
    need.set(c, (need.get(c) || 0) - 1);
    while (missing === 0 && t.length) {
      if (!best || right - left + 1 < best.length) best = s.slice(left, right + 1);
      const d = s[left++];
      need.set(d, need.get(d) + 1);
      if (need.get(d) > 0) missing++;
    }
  }
  return best;
}

// ----- How to call -----
console.log(minWindow("ADOBECODEBANC", "ABC"));

// ----- Output -----
// BANC`,
        },
      ],
    },
  ],
  "Day 30": [
    {
      problem: "Pacific Atlantic Water Flow",
      link: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
      approaches: [
        {
          name: "DFS from the Oceans",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "Start at each ocean edge and climb to equal or higher cells. Cells reached by both are the answer.",
          code: js`function pacificAtlantic(h) {
  const R = h.length;
  const C = h[0].length;
  const dfs = (r, c, seen, prev) => {
    if (r < 0 || c < 0 || r >= R || c >= C || seen.has(r * C + c) || h[r][c] < prev) return;
    seen.add(r * C + c);
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dfs(r + dr, c + dc, seen, h[r][c]);
  };
  const pac = new Set();
  const atl = new Set();
  for (let r = 0; r < R; r++) { dfs(r, 0, pac, 0); dfs(r, C - 1, atl, 0); }
  for (let c = 0; c < C; c++) { dfs(0, c, pac, 0); dfs(R - 1, c, atl, 0); }
  return [...pac].filter((k) => atl.has(k)).map((k) => [Math.floor(k / C), k % C]);
}

// ----- How to call -----
const cells = pacificAtlantic([[1, 2, 2], [3, 2, 3], [2, 4, 5]]);
cells.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
console.log(JSON.stringify(cells));

// ----- Output -----
// [[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]`,
        },
      ],
    },
    {
      problem: "Decode String Utility",
      link: "https://leetcode.com/problems/decode-string/",
      approaches: [
        {
          name: "Stack",
          timeComplexity: "O(output length)",
          spaceComplexity: "O(output length)",
          explanation:
            "At '[' save the current text and number. At ']' repeat the inner text.",
          code: js`function decodeString(s) {
  const stack = [];
  let text = "";
  let num = 0;
  for (const c of s) {
    if (c >= "0" && c <= "9") num = num * 10 + Number(c);
    else if (c === "[") { stack.push([text, num]); text = ""; num = 0; }
    else if (c === "]") { const [prev, n] = stack.pop(); text = prev + text.repeat(n); }
    else text += c;
  }
  return text;
}

// ----- How to call -----
console.log(decodeString("3[a]2[bc]"));

// ----- Output -----
// aaabcbc`,
        },
      ],
    },
    {
      problem: "Trie (Prefix Tree) Implementation",
      link: "https://leetcode.com/problems/implement-trie-prefix-tree/",
      approaches: [
        {
          name: "Nested Maps",
          timeComplexity: "O(word length)",
          spaceComplexity: "O(total letters)",
          explanation:
            "Each letter is one step in a tree. Mark where a full word ends.",
          code: js`class Trie {
  root = new Map();
  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set("end", true);
  }
  find(text) {
    let node = this.root;
    for (const c of text) node = node?.get(c);
    return node;
  }
  search(word) { return this.find(word)?.has("end") ?? false; }
  startsWith(prefix) { return this.find(prefix) !== undefined; }
}

// ----- How to call -----
const trie = new Trie();
trie.insert("apple");
console.log(trie.search("apple"));
console.log(trie.startsWith("app"));
console.log(trie.search("app"));

// ----- Output -----
// true
// true
// false`,
        },
      ],
    },
  ],
  "Day 31": [
    {
      problem: "Micro-task Queue Scheduler",
      link: "",
      approaches: [
        {
          name: "queueMicrotask",
          timeComplexity: "O(1)",
          spaceComplexity: "O(1)",
          explanation:
            "Microtasks run after the current code and before setTimeout callbacks.",
          code: js`function schedule(fn) {
  queueMicrotask(fn);
}

// ----- How to call -----
setTimeout(() => console.log("3. timeout"), 0);
schedule(() => console.log("2. microtask"));
console.log("1. normal code");

// ----- Output -----
// 1. normal code
// 2. microtask
// 3. timeout`,
        },
      ],
    },
    {
      problem: "Object.assign Polyfill",
      link: "",
      approaches: [
        {
          name: "Copy Own Keys",
          timeComplexity: "O(total keys)",
          spaceComplexity: "O(1) extra",
          explanation:
            "Copy every own enumerable key, including symbol keys, from each source.",
          code: js`function assign(target, ...sources) {
  if (target === null || target === undefined) throw new TypeError("Target cannot be null or undefined");
  const out = Object(target);
  for (const src of sources) {
    if (src === null || src === undefined) continue;
    const from = Object(src);
    for (const key of Reflect.ownKeys(from)) {
      if (Object.prototype.propertyIsEnumerable.call(from, key)) out[key] = from[key];
    }
  }
  return out;
}

// ----- How to call -----
console.log(JSON.stringify(assign({ a: 1 }, { b: 2 })));

// ----- Output -----
// {"a":1,"b":2}`,
        },
      ],
    },
    {
      problem: "Nested Schema Validator Engine",
      link: "",
      approaches: [
        {
          name: "Recursive Check",
          timeComplexity: "O(n)",
          spaceComplexity: "O(depth)",
          explanation:
            'Each rule is a type name, or { type: "object", fields }. Check every key.',
          code: js`function validate(schema, data) {
  if (data === null || typeof data !== "object") return false;
  return Object.entries(schema).every(([key, rule]) => {
    if (!(key in data)) return false;
    if (typeof rule === "string") return typeof data[key] === rule;
    if (rule.type === "object") return validate(rule.fields, data[key]);
    return typeof data[key] === rule.type;
  });
}

// ----- How to call -----
const schema = { user: { type: "object", fields: { id: "number" } } };
console.log(validate(schema, { user: { id: 1 } }));
console.log(validate(schema, { user: { id: "1" } }));

// ----- Output -----
// true
// false`,
        },
      ],
    },
  ],
  "Day 32": [
    {
      problem: "Deep Object Filter",
      link: "",
      approaches: [
        {
          name: "Recursive Rebuild",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Keep values that pass cb. Filter inner objects too, and drop them if they become empty.",
          code: js`function deepFilter(obj, cb) {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const child = deepFilter(value, cb);
      if (Object.keys(child).length) out[key] = child;
    } else if (cb(value, key)) {
      out[key] = value;
    }
  }
  return out;
}

// ----- How to call -----
console.log(JSON.stringify(deepFilter({ a: 1, b: { c: 2, d: 3 } }, (v) => v > 2)));

// ----- Output -----
// {"b":{"d":3}}`,
        },
      ],
    },
    {
      problem: "Priority Task Execution Wrapper",
      link: "",
      approaches: [
        {
          name: "Priority Queues",
          timeComplexity: "O(1) per task",
          spaceComplexity: "O(n)",
          explanation:
            "Keep one list per priority. Always run high first, then medium, then low, one at a time.",
          code: js`function createPriorityRunner() {
  const queues = { high: [], medium: [], low: [] };
  let running = false;
  async function run() {
    running = true;
    let job;
    while ((job = queues.high.shift() || queues.medium.shift() || queues.low.shift())) await job();
    running = false;
  }
  return function enqueue(task, priority = "medium") {
    return new Promise((resolve, reject) => {
      queues[priority].push(() => Promise.resolve().then(task).then(resolve, reject));
      if (!running) { running = true; queueMicrotask(run); }
    });
  };
}

// ----- How to call -----
const enqueue = createPriorityRunner();
enqueue(() => console.log("low task"), "low");
enqueue(() => console.log("high task"), "high");

// ----- Output -----
// high task
// low task`,
        },
      ],
    },
    {
      problem: "Smart Data-Binding Mechanism",
      link: "",
      approaches: [
        {
          name: "Object.defineProperty",
          timeComplexity: "O(1)",
          spaceComplexity: "O(1)",
          explanation:
            "Replace the property with a getter and setter. The setter calls your function on change.",
          code: js`function bind(obj, key, sideEffect) {
  let value = obj[key];
  Object.defineProperty(obj, key, {
    get: () => value,
    set(next) {
      if (Object.is(next, value)) return;
      value = next;
      sideEffect(next);
    },
    enumerable: true,
    configurable: true,
  });
}

// ----- How to call -----
const obj = { val: 1 };
bind(obj, "val", (v) => console.log("changed to", v));
obj.val = 2;

// ----- Output -----
// changed to 2`,
        },
      ],
    },
  ],
  "Day 33": [
    {
      problem: "Find Missing Number",
      link: "https://leetcode.com/problems/missing-number/",
      approaches: [
        {
          name: "Sum Formula",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Expected sum of 0..n minus actual sum gives the missing number.",
          code: js`function missingNumber(nums) {
  const n = nums.length;
  return (n * (n + 1)) / 2 - nums.reduce((a, b) => a + b, 0);
}

// ----- How to call -----
console.log(missingNumber([3, 0, 1]));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Move Zeroes",
      link: "https://leetcode.com/problems/move-zeroes/",
      approaches: [
        {
          name: "Write Pointer",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Swap each non-zero number forward to the next free spot.",
          code: js`function moveZeroes(nums) {
  let write = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) { [nums[write], nums[i]] = [nums[i], nums[write]]; write++; }
  }
  return nums;
}

// ----- How to call -----
console.log(JSON.stringify(moveZeroes([0, 1, 0, 3, 12])));

// ----- Output -----
// [1,3,12,0,0]`,
        },
      ],
    },
    {
      problem: "Majority Element Detection",
      link: "https://leetcode.com/problems/majority-element/",
      approaches: [
        {
          name: "Boyer-Moore Voting",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Same number adds a vote, a different one removes a vote. The majority survives.",
          code: js`function majorityElement(nums) {
  let candidate;
  let votes = 0;
  for (const n of nums) {
    if (votes === 0) candidate = n;
    votes += n === candidate ? 1 : -1;
  }
  return candidate;
}

// ----- How to call -----
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]));

// ----- Output -----
// 2`,
        },
      ],
    },
  ],
  "Day 34": [
    {
      problem: "Detect Subtree Configurations",
      link: "https://leetcode.com/problems/subtree-of-another-tree/",
      approaches: [
        {
          name: "Compare at Every Node",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(h)",
          explanation:
            "At each node check whether the tree starting there is identical to subRoot.",
          code: js`function isSubtree(root, subRoot) {
  const same = (a, b) =>
    !a || !b ? !a && !b : a.val === b.val && same(a.left, b.left) && same(a.right, b.right);
  if (!root) return !subRoot;
  return same(root, subRoot) || isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(isSubtree(toTree([3, 4, 5, 1, 2]), toTree([4, 1, 2])));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Symmetric Tree Verification",
      link: "https://leetcode.com/problems/symmetric-tree/",
      approaches: [
        {
          name: "Mirror Check",
          timeComplexity: "O(n)",
          spaceComplexity: "O(h)",
          explanation:
            "Left side's left must match right side's right, and the other way too.",
          code: js`function isSymmetric(root) {
  const mirror = (a, b) =>
    !a || !b ? !a && !b : a.val === b.val && mirror(a.left, b.right) && mirror(a.right, b.left);
  return !root || mirror(root.left, root.right);
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(isSymmetric(toTree([1, 2, 2, 3, 4, 4, 3])));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Sorted Array to Balanced BST",
      link: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
      approaches: [
        {
          name: "Middle as Root",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "The middle value is the root. Do the same for the left and right halves. More than one balanced answer is valid.",
          code: js`function sortedArrayToBST(nums, l = 0, r = nums.length - 1) {
  if (l > r) return null;
  const m = (l + r) >> 1;
  return { val: nums[m], left: sortedArrayToBST(nums, l, m - 1), right: sortedArrayToBST(nums, m + 1, r) };
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(JSON.stringify(treeToArray(sortedArrayToBST([-10, -3, 0, 5, 9]))));

// ----- Output -----
// [0,-10,5,null,-3,null,9]`,
        },
      ],
    },
  ],
  "Day 35": [
    {
      problem: "Kth Smallest Element in a BST",
      link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
      approaches: [
        {
          name: "In-order with Stack",
          timeComplexity: "O(h + k)",
          spaceComplexity: "O(h)",
          explanation:
            "Visiting left, node, right gives sorted order. Stop at the kth node.",
          code: js`function kthSmallest(root, k) {
  const stack = [];
  while (root || stack.length) {
    while (root) { stack.push(root); root = root.left; }
    root = stack.pop();
    if (--k === 0) return root.val;
    root = root.right;
  }
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(kthSmallest(toTree([3, 1, 4, null, 2]), 1));

// ----- Output -----
// 1`,
        },
      ],
    },
    {
      problem: "Binary Tree Right Side View",
      link: "https://leetcode.com/problems/binary-tree-right-side-view/",
      approaches: [
        {
          name: "Level by Level",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation: "Take the last node of every level.",
          code: js`function rightSideView(root) {
  const out = [];
  let level = root ? [root] : [];
  while (level.length) {
    out.push(level.at(-1).val);
    level = level.flatMap((n) => [n.left, n.right].filter(Boolean));
  }
  return out;
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

console.log(JSON.stringify(rightSideView(toTree([1, 2, 3, null, 5, null, 4]))));

// ----- Output -----
// [1,3,4]`,
        },
      ],
    },
    {
      problem: "Serialize and Deserialize a Binary Tree",
      link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
      approaches: [
        {
          name: "Preorder with null Markers",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "Write node, left, right, and 'null' for empty places. Read back in the same order. The string differs from the sample, which uses level order.",
          code: js`function serialize(root) {
  if (!root) return "null";
  return root.val + "," + serialize(root.left) + "," + serialize(root.right);
}
function deserialize(data) {
  const parts = data.split(",");
  let i = 0;
  return (function build() {
    const v = parts[i++];
    if (v === "null") return null;
    return { val: Number(v), left: build(), right: build() };
  })();
}

// ----- How to call -----
// Helpers: array (level order) <-> tree
function toTree(arr) {
  const make = (v) => (v === null || v === undefined ? null : { val: v, left: null, right: null });
  const root = make(arr[0]);
  const queue = root ? [root] : [];
  for (let i = 1; i < arr.length; ) {
    const node = queue.shift();
    node.left = make(arr[i++]);
    node.right = make(arr[i++]);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return root;
}
function treeToArray(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

const text = serialize(toTree([1, 2, 3]));
console.log(text);
console.log(JSON.stringify(treeToArray(deserialize(text))));

// ----- Output -----
// 1,2,null,null,3,null,null
// [1,2,3]`,
        },
      ],
    },
  ],
  "Day 36": [
    {
      problem: "Single Element in a Sorted Array",
      link: "https://leetcode.com/problems/single-element-in-a-sorted-array/",
      approaches: [
        {
          name: "Binary Search on Pairs",
          timeComplexity: "O(log n)",
          spaceComplexity: "O(1)",
          explanation:
            "Before the single number, pairs start at even positions. After it, they do not.",
          code: js`function singleNonDuplicate(nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    let m = (l + r) >> 1;
    if (m % 2) m--;
    if (nums[m] === nums[m + 1]) l = m + 2;
    else r = m;
  }
  return nums[l];
}

// ----- How to call -----
console.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Number of 1 Bits",
      link: "https://leetcode.com/problems/number-of-1-bits/",
      approaches: [
        {
          name: "Brian Kernighan",
          timeComplexity: "O(number of 1s)",
          spaceComplexity: "O(1)",
          explanation:
            "n & (n - 1) removes the lowest 1 bit. Count how many times you can do it.",
          code: js`function hammingWeight(n) {
  let count = 0;
  while (n !== 0) { n &= n - 1; count++; }
  return count;
}

// ----- How to call -----
console.log(hammingWeight(0b1011));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Reverse 32-Bits Unsigned Integer",
      link: "https://leetcode.com/problems/reverse-bits/",
      approaches: [
        {
          name: "Shift Bit by Bit",
          timeComplexity: "O(32)",
          spaceComplexity: "O(1)",
          explanation:
            "Take the last bit of n and add it to the end of the result, 32 times.",
          code: js`function reverseBits(n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;
}

// ----- How to call -----
console.log(reverseBits(43261596));

// ----- Output -----
// 964176192`,
        },
      ],
    },
  ],
  "Day 37": [
    {
      problem: "Jump Game",
      link: "https://leetcode.com/problems/jump-game/",
      approaches: [
        {
          name: "Furthest Reach",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Track the furthest index you can reach. If you stand beyond it, you are stuck.",
          code: js`function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}

// ----- How to call -----
console.log(canJump([2, 3, 1, 1, 4]));
console.log(canJump([3, 2, 1, 0, 4]));

// ----- Output -----
// true
// false`,
        },
      ],
    },
    {
      problem: "Gas Station Circuit Loop",
      link: "https://leetcode.com/problems/gas-station/",
      approaches: [
        {
          name: "Greedy",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "If the tank goes below zero, start again from the next station. Total gas must cover total cost.",
          code: js`function canCompleteCircuit(gas, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) { start = i + 1; tank = 0; }
  }
  return total < 0 ? -1 : start;
}

// ----- How to call -----
console.log(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Task Scheduler Pattern",
      link: "https://leetcode.com/problems/task-scheduler/",
      approaches: [
        {
          name: "Count Formula",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1) for 26 letters",
          explanation:
            "The most frequent task creates the gaps. Other tasks fill them.",
          code: js`function leastInterval(tasks, n) {
  const count = {};
  for (const t of tasks) count[t] = (count[t] || 0) + 1;
  const values = Object.values(count);
  const max = Math.max(...values);
  const ties = values.filter((v) => v === max).length;
  return Math.max(tasks.length, (max - 1) * (n + 1) + ties);
}

// ----- How to call -----
console.log(leastInterval(["A", "A", "A", "B", "B", "B"], 2));

// ----- Output -----
// 8`,
        },
      ],
    },
  ],
  "Day 38": [
    {
      problem: "Longest Increasing Subsequence",
      link: "https://leetcode.com/problems/longest-increasing-subsequence/",
      approaches: [
        {
          name: "Dynamic Programming (Easy)",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(n)",
          explanation:
            "For each number, extend the best chain that ends with a smaller number.",
          code: js`function lengthOfLIS(nums) {
  const dp = nums.map(() => 1);
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
  }
  return Math.max(0, ...dp);
}

// ----- How to call -----
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]));

// ----- Output -----
// 4`,
        },
        {
          name: "Binary Search (Optimal)",
          timeComplexity: "O(n log n)",
          spaceComplexity: "O(n)",
          explanation:
            "tails[i] is the smallest ending value of a chain of length i + 1.",
          code: js`function lisFast(nums) {
  const tails = [];
  for (const n of nums) {
    let l = 0;
    let r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < n) l = m + 1;
      else r = m;
    }
    tails[l] = n;
  }
  return tails.length;
}

// ----- How to call -----
console.log(lisFast([10, 9, 2, 5, 3, 7, 101, 18]));

// ----- Output -----
// 4`,
        },
      ],
    },
    {
      problem: "Levenshtein Edit Distance",
      link: "https://leetcode.com/problems/edit-distance/",
      approaches: [
        {
          name: "2D Table",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "dp[i][j] is the cost to turn i letters into j letters using insert, delete or replace.",
          code: js`function minDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

// ----- How to call -----
console.log(minDistance("horse", "ros"));

// ----- Output -----
// 3`,
        },
      ],
    },
    {
      problem: "Coin Change II Combinations",
      link: "https://leetcode.com/problems/coin-change-ii/",
      approaches: [
        {
          name: "Coins in Outer Loop",
          timeComplexity: "O(amount * coins)",
          spaceComplexity: "O(amount)",
          explanation:
            "Handle one coin at a time so the same set is not counted twice.",
          code: js`function change(amount, coins) {
  const dp = Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const c of coins) for (let x = c; x <= amount; x++) dp[x] += dp[x - c];
  return dp[amount];
}

// ----- How to call -----
console.log(change(5, [1, 2, 5]));

// ----- Output -----
// 4`,
        },
      ],
    },
  ],
  "Day 39": [
    {
      problem: "Find the Duplicate Number",
      link: "https://leetcode.com/problems/find-the-duplicate-number/",
      approaches: [
        {
          name: "Floyd's Cycle",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Treat each value as the next index. The duplicate is where the loop begins.",
          code: js`function findDuplicate(nums) {
  let slow = 0;
  let fast = 0;
  do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow !== fast);
  slow = 0;
  while (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }
  return slow;
}

// ----- How to call -----
console.log(findDuplicate([1, 3, 4, 2, 2]));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Search a 2D Matrix efficiently",
      link: "https://leetcode.com/problems/search-a-2d-matrix/",
      approaches: [
        {
          name: "One Binary Search",
          timeComplexity: "O(log(m * n))",
          spaceComplexity: "O(1)",
          explanation: "Think of the grid as one long sorted list.",
          code: js`function searchMatrix(matrix, target) {
  const cols = matrix[0].length;
  let l = 0;
  let r = matrix.length * cols - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    const v = matrix[Math.floor(m / cols)][m % cols];
    if (v === target) return true;
    if (v < target) l = m + 1;
    else r = m - 1;
  }
  return false;
}

// ----- How to call -----
console.log(searchMatrix([[1, 3, 5], [10, 11, 16]], 3));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Find Peak Element Location",
      link: "https://leetcode.com/problems/find-peak-element/",
      approaches: [
        {
          name: "Go Uphill",
          timeComplexity: "O(log n)",
          spaceComplexity: "O(1)",
          explanation:
            "If the next number is bigger, a peak is on the right, otherwise on the left or here.",
          code: js`function findPeakElement(nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] < nums[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

// ----- How to call -----
console.log(findPeakElement([1, 2, 3, 1]));

// ----- Output -----
// 2`,
        },
      ],
    },
  ],
  "Day 40": [
    {
      problem: "Remove Nth Node From End of List",
      link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
      approaches: [
        {
          name: "Two Pointers with Gap",
          timeComplexity: "O(L)",
          spaceComplexity: "O(1)",
          explanation:
            "Move one pointer n steps ahead, then move both. The slow one stops before the node to delete.",
          code: js`function removeNthFromEnd(head, n) {
  const dummy = { val: 0, next: head };
  let fast = dummy;
  let slow = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return dummy.next;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(JSON.stringify(toArray(removeNthFromEnd(toList([1, 2, 3, 4, 5]), 2))));

// ----- Output -----
// [1,2,3,5]`,
        },
      ],
    },
    {
      problem: "Reorder List Linking Sequence",
      link: "https://leetcode.com/problems/reorder-list/",
      approaches: [
        {
          name: "Split, Reverse, Merge",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Find the middle, reverse the second half, then take nodes from each half in turn.",
          code: js`function reorderList(head) {
  if (!head) return head;
  let slow = head;
  let fast = head;
  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }
  let second = null;
  let cur = slow.next;
  slow.next = null;
  while (cur) { const next = cur.next; cur.next = second; second = cur; cur = next; }
  let first = head;
  while (second) {
    const a = first.next;
    const b = second.next;
    first.next = second;
    second.next = a;
    first = a;
    second = b;
  }
  return head;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(JSON.stringify(toArray(reorderList(toList([1, 2, 3, 4])))));

// ----- Output -----
// [1,4,2,3]`,
        },
      ],
    },
    {
      problem: "Palindrome Linked List Confirmation",
      link: "https://leetcode.com/problems/palindrome-linked-list/",
      approaches: [
        {
          name: "Copy to Array (Easy)",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation: "Put values in an array and compare from both ends.",
          code: js`function isPalindromeEasy(head) {
  const a = [];
  for (; head; head = head.next) a.push(head.val);
  return a.every((v, i) => v === a[a.length - 1 - i]);
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(isPalindromeEasy(toList([1, 2, 2, 1])));

// ----- Output -----
// true`,
        },
        {
          name: "Reverse Second Half (Optimal)",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Reverse from the middle and compare both halves. This changes the list.",
          code: js`function isPalindrome(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  let prev = null;
  while (slow) { const next = slow.next; slow.next = prev; prev = slow; slow = next; }
  while (prev) {
    if (prev.val !== head.val) return false;
    prev = prev.next;
    head = head.next;
  }
  return true;
}

// ----- How to call -----
// Helpers: array <-> linked list
const toList = (arr) => arr.reduceRight((next, val) => ({ val, next }), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(isPalindrome(toList([1, 2, 2, 1])));

// ----- Output -----
// true`,
        },
      ],
    },
  ],
  "Day 41": [
    {
      problem: "Subarray Sum Equals K",
      link: "https://leetcode.com/problems/subarray-sum-equals-k/",
      approaches: [
        {
          name: "Prefix Sum Map",
          timeComplexity: "O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "If (current sum - k) was seen before, the part in between adds up to k.",
          code: js`function subarraySum(nums, k) {
  const seen = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;
  for (const n of nums) {
    sum += n;
    count += seen.get(sum - k) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
  }
  return count;
}

// ----- How to call -----
console.log(subarraySum([1, 1, 1], 2));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Maximum Subarray (Kadane's Algorithm)",
      link: "https://leetcode.com/problems/maximum-subarray/",
      approaches: [
        {
          name: "Kadane",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "At each number decide: start fresh here, or continue the old sum.",
          code: js`function maxSubArray(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

// ----- How to call -----
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// ----- Output -----
// 6`,
        },
      ],
    },
    {
      problem: "Minimum Size Subarray Sum",
      link: "https://leetcode.com/problems/minimum-size-subarray-sum/",
      approaches: [
        {
          name: "Sliding Window",
          timeComplexity: "O(n)",
          spaceComplexity: "O(1)",
          explanation:
            "Add on the right. While the sum is big enough, record the length and remove from the left. Numbers are positive.",
          code: js`function minSubArrayLen(target, nums) {
  let left = 0;
  let sum = 0;
  let best = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left++];
    }
  }
  return best === Infinity ? 0 : best;
}

// ----- How to call -----
console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));

// ----- Output -----
// 2`,
        },
      ],
    },
  ],
  "Day 42": [
    {
      problem: "Palindromic Substrings Count",
      link: "https://leetcode.com/problems/palindromic-substrings/",
      approaches: [
        {
          name: "Expand from Center",
          timeComplexity: "O(n^2)",
          spaceComplexity: "O(1)",
          explanation: "From every middle, count each successful expansion.",
          code: js`function countSubstrings(s) {
  let count = 0;
  for (let c = 0; c < 2 * s.length - 1; c++) {
    let l = c >> 1;
    let r = l + (c % 2);
    while (l >= 0 && r < s.length && s[l] === s[r]) { count++; l--; r++; }
  }
  return count;
}

// ----- How to call -----
console.log(countSubstrings("aaa"));

// ----- Output -----
// 6`,
        },
      ],
    },
    {
      problem: "Longest Repeating Character Replacement",
      link: "https://leetcode.com/problems/longest-repeating-character-replacement/",
      approaches: [
        {
          name: "Sliding Window",
          timeComplexity: "O(n)",
          spaceComplexity: "O(k)",
          explanation:
            "A window is fine if its length minus the most frequent letter count is at most k.",
          code: js`function characterReplacement(s, k) {
  const count = {};
  let left = 0;
  let maxFreq = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    count[s[right]] = (count[s[right]] || 0) + 1;
    maxFreq = Math.max(maxFreq, count[s[right]]);
    if (right - left + 1 - maxFreq > k) count[s[left++]]--;
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// ----- How to call -----
console.log(characterReplacement("ABAB", 2));

// ----- Output -----
// 4`,
        },
      ],
    },
    {
      problem: "Find All Anagrams in a String",
      link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
      approaches: [
        {
          name: "Fixed Window Count",
          timeComplexity: "O(n + m)",
          spaceComplexity: "O(k)",
          explanation:
            "Slide a window the size of p and track how many letters are still needed.",
          code: js`function findAnagrams(s, p) {
  const need = {};
  for (const c of p) need[c] = (need[c] || 0) + 1;
  let missing = p.length;
  const out = [];
  for (let i = 0; i < s.length; i++) {
    if (need[s[i]] > 0) missing--;
    need[s[i]] = (need[s[i]] || 0) - 1;
    if (i >= p.length) {
      const old = s[i - p.length];
      if (need[old] >= 0) missing++;
      need[old]++;
    }
    if (missing === 0) out.push(i - p.length + 1);
  }
  return out;
}

// ----- How to call -----
console.log(JSON.stringify(findAnagrams("cbaebabacd", "abc")));

// ----- Output -----
// [0,6]`,
        },
      ],
    },
  ],
  "Day 43": [
    {
      problem: "Surrounded Regions Capture",
      link: "https://leetcode.com/problems/surrounded-regions/",
      approaches: [
        {
          name: "Protect from the Border",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "Mark every 'O' connected to the border as safe. All other 'O' become 'X'.",
          code: js`function solve(board) {
  const R = board.length;
  const C = board[0].length;
  const mark = (r, c) => {
    if (board[r]?.[c] !== "O") return;
    board[r][c] = "S";
    mark(r + 1, c); mark(r - 1, c); mark(r, c + 1); mark(r, c - 1);
  };
  for (let r = 0; r < R; r++) { mark(r, 0); mark(r, C - 1); }
  for (let c = 0; c < C; c++) { mark(0, c); mark(R - 1, c); }
  for (const row of board) {
    for (let c = 0; c < C; c++) row[c] = row[c] === "S" ? "O" : "X";
  }
  return board;
}

// ----- How to call -----
console.log(JSON.stringify(solve([["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]])));

// ----- Output -----
// [["X","X","X"],["X","X","X"],["X","X","X"]]`,
        },
      ],
    },
    {
      problem: "Islands and Treasure Distance",
      link: "https://leetcode.com/problems/walls-and-gates/",
      approaches: [
        {
          name: "Multi-Source BFS",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "Start from all treasures (0) together. -1 is a wall. Each step outward adds 1.",
          code: js`function wallsAndGates(grid) {
  const g = grid.map((row) => row.map((v) => (v === "INF" ? Infinity : Number(v))));
  const queue = [];
  g.forEach((row, r) => row.forEach((v, c) => v === 0 && queue.push([r, c])));
  for (let i = 0; i < queue.length; i++) {
    const [r, c] = queue[i];
    for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (g[x]?.[y] === Infinity) { g[x][y] = g[r][c] + 1; queue.push([x, y]); }
    }
  }
  return g;
}

// ----- How to call -----
console.log(JSON.stringify(wallsAndGates([["INF", "-1", "0"], ["INF", "INF", "INF"]])));

// ----- Output -----
// [[4,-1,0],[3,2,1]]`,
        },
      ],
    },
    {
      problem: "Rotting Oranges Duration Analysis",
      link: "https://leetcode.com/problems/rotting-oranges/",
      approaches: [
        {
          name: "BFS by Minutes",
          timeComplexity: "O(m * n)",
          spaceComplexity: "O(m * n)",
          explanation:
            "All rotten oranges spread together. Each round is one minute.",
          code: js`function orangesRotting(grid) {
  const g = grid.map((row) => [...row]);
  let queue = [];
  let fresh = 0;
  g.forEach((row, r) => row.forEach((v, c) => {
    if (v === 2) queue.push([r, c]);
    if (v === 1) fresh++;
  }));
  let minutes = 0;
  while (fresh && queue.length) {
    const next = [];
    for (const [r, c] of queue) {
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (g[x]?.[y] === 1) { g[x][y] = 2; fresh--; next.push([x, y]); }
      }
    }
    queue = next;
    minutes++;
  }
  return fresh ? -1 : minutes;
}

// ----- How to call -----
console.log(orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]));

// ----- Output -----
// 4`,
        },
      ],
    },
  ],
  "Day 44": [
    {
      problem: "Graph Valid Tree Verification",
      link: "https://leetcode.com/problems/graph-valid-tree/",
      approaches: [
        {
          name: "Union-Find",
          timeComplexity: "Almost O(n)",
          spaceComplexity: "O(n)",
          explanation: "A tree has exactly n - 1 edges and no cycle.",
          code: js`function validTree(n, edges) {
  if (edges.length !== n - 1) return false;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  return edges.every(([a, b]) => {
    const x = find(a);
    const y = find(b);
    if (x === y) return false;
    parent[x] = y;
    return true;
  });
}

// ----- How to call -----
console.log(validTree(5, [[0, 1], [0, 2], [0, 3], [1, 4]]));

// ----- Output -----
// true`,
        },
      ],
    },
    {
      problem: "Number of Connected Components",
      link: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
      approaches: [
        {
          name: "Union-Find",
          timeComplexity: "Almost O(n + E)",
          spaceComplexity: "O(n)",
          explanation:
            "Start with n groups. Each time two different groups join, subtract 1.",
          code: js`function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let groups = n;
  for (const [a, b] of edges) {
    const x = find(a);
    const y = find(b);
    if (x !== y) { parent[x] = y; groups--; }
  }
  return groups;
}

// ----- How to call -----
console.log(countComponents(5, [[0, 1], [1, 2], [3, 4]]));

// ----- Output -----
// 2`,
        },
      ],
    },
    {
      problem: "Redundant Connection Discovery",
      link: "https://leetcode.com/problems/redundant-connection/",
      approaches: [
        {
          name: "Union-Find",
          timeComplexity: "Almost O(n)",
          spaceComplexity: "O(n)",
          explanation:
            "The first edge joining two nodes already in the same group makes a cycle.",
          code: js`function findRedundantConnection(edges) {
  const parent = [];
  const find = (x) => {
    parent[x] ??= x;
    return parent[x] === x ? x : (parent[x] = find(parent[x]));
  };
  for (const [a, b] of edges) {
    const x = find(a);
    const y = find(b);
    if (x === y) return [a, b];
    parent[x] = y;
  }
  return [];
}

// ----- How to call -----
console.log(JSON.stringify(findRedundantConnection([[1, 2], [1, 3], [2, 3]])));

// ----- Output -----
// [2,3]`,
        },
      ],
    },
  ],
  "Day 45": [
    {
      problem: "Minimum Cost to Connect Two Groups of Points",
      link: "https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/",
      approaches: [
        {
          name: "Bitmask DP",
          timeComplexity: "O(m * n * 2^n)",
          spaceComplexity: "O(2^n)",
          explanation:
            "mask records which group-2 points are connected. Connect each group-1 point, then fix any group-2 point left over with its cheapest link.",
          code: js`function connectTwoGroups(cost) {
  const n = cost[0].length;
  let dp = Array(1 << n).fill(Infinity);
  dp[0] = 0;
  for (const row of cost) {
    const next = Array(1 << n).fill(Infinity);
    for (let mask = 0; mask < 1 << n; mask++) {
      for (let j = 0; j < n; j++) {
        const m = mask | (1 << j);
        // add a link from this point (new or extra)
        next[m] = Math.min(next[m], dp[mask] + row[j], next[mask] + row[j]);
      }
    }
    dp = next;
  }
  const cheapest = Array.from({ length: n }, (_, j) => Math.min(...cost.map((r) => r[j])));
  return Math.min(...dp.map((v, mask) =>
    v + cheapest.reduce((s, c, j) => s + (mask & (1 << j) ? 0 : c), 0)));
}

// ----- How to call -----
console.log(connectTwoGroups([[15, 96], [36, 2]]));

// ----- Output -----
// 17`,
        },
      ],
    },
    {
      problem: "Number of Ways to Form a Target String Given a Dictionary",
      link: "https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/",
      approaches: [
        {
          name: "DP with Column Counts",
          timeComplexity: "O(columns * (target + words))",
          spaceComplexity: "O(target + columns * 26)",
          explanation:
            "For each column, either skip it or use it for the next target letter. BigInt keeps large numbers exact.",
          code: js`function numWays(words, target) {
  const MOD = 1000000007n;
  const dp = Array(target.length + 1).fill(0n);
  dp[0] = 1n;
  for (let col = 0; col < words[0].length; col++) {
    const count = {};
    for (const w of words) count[w[col]] = (count[w[col]] || 0) + 1;
    for (let i = target.length; i > 0; i--) {
      dp[i] = (dp[i] + dp[i - 1] * BigInt(count[target[i - 1]] || 0)) % MOD;
    }
  }
  return Number(dp[target.length]);
}

// ----- How to call -----
console.log(numWays(["acca", "bbbb", "caca"], "aba"));

// ----- Output -----
// 6`,
        },
      ],
    },
    {
      problem: "Maximize Score After N Operations",
      link: "https://leetcode.com/problems/maximize-score-after-n-operations/",
      approaches: [
        {
          name: "Bitmask DP",
          timeComplexity: "O(2^m * m^2 * log V), m = 2n",
          spaceComplexity: "O(2^m)",
          explanation:
            "mask records used numbers. The operation number is used count / 2 + 1.",
          code: js`function maxScore(nums) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const m = nums.length;
  const dp = Array(1 << m).fill(-1);
  dp[0] = 0;
  for (let mask = 0; mask < 1 << m; mask++) {
    if (dp[mask] < 0) continue;
    const used = mask.toString(2).split("1").length - 1;
    const op = used / 2 + 1;
    for (let i = 0; i < m; i++) {
      for (let j = i + 1; j < m; j++) {
        if (mask & ((1 << i) | (1 << j))) continue;
        const next = mask | (1 << i) | (1 << j);
        dp[next] = Math.max(dp[next], dp[mask] + op * gcd(nums[i], nums[j]));
      }
    }
  }
  return dp[(1 << m) - 1];
}

// ----- How to call -----
console.log(maxScore([1, 2]));
console.log(maxScore([3, 4, 6, 8]));

// ----- Output -----
// 1
// 11`,
        },
      ],
    },
    {
      problem: "Optimal Account Balancing",
      link: "https://leetcode.com/problems/optimal-account-balancing/",
      approaches: [
        {
          name: "Backtracking",
          timeComplexity: "O(n!) worst case",
          spaceComplexity: "O(n)",
          explanation:
            "Find each person's net balance. Settle the first non-zero balance with someone of the opposite sign.",
          code: js`function minTransfers(transactions) {
  const net = new Map();
  for (const [from, to, amount] of transactions) {
    net.set(from, (net.get(from) || 0) - amount);
    net.set(to, (net.get(to) || 0) + amount);
  }
  const debts = [...net.values()].filter((v) => v !== 0);
  function go(i) {
    while (i < debts.length && debts[i] === 0) i++;
    if (i === debts.length) return 0;
    let best = Infinity;
    for (let j = i + 1; j < debts.length; j++) {
      if (debts[i] * debts[j] < 0) {
        debts[j] += debts[i];
        best = Math.min(best, 1 + go(i + 1));
        debts[j] -= debts[i];
      }
    }
    return best;
  }
  return go(0);
}

// ----- How to call -----
console.log(minTransfers([[0, 1, 10], [1, 0, 1], [1, 2, 5], [2, 0, 5]]));

// ----- Output -----
// 1`,
        },
      ],
    },
    {
      problem: "Minimum Cost to Reach Destination in Time",
      link: "https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/",
      approaches: [
        {
          name: "DP over Time",
          timeComplexity: "O(maxTime * edges)",
          spaceComplexity: "O(maxTime * n)",
          explanation:
            "dp[t][node] is the lowest fee to be at node after exactly t minutes. The answer is the best over all t up to maxTime. Roads work both ways.",
          code: js`function minCost(maxTime, edges, passingFees) {
  const n = passingFees.length;
  const dp = Array.from({ length: maxTime + 1 }, () => Array(n).fill(Infinity));
  dp[0][0] = passingFees[0];
  for (let t = 1; t <= maxTime; t++) {
    for (const [a, b, time] of edges) {
      if (time > t) continue;
      dp[t][b] = Math.min(dp[t][b], dp[t - time][a] + passingFees[b]);
      dp[t][a] = Math.min(dp[t][a], dp[t - time][b] + passingFees[a]);
    }
  }
  const best = Math.min(...dp.map((row) => row[n - 1]));
  return best === Infinity ? -1 : best;
}

// ----- How to call -----
const edges = [[0, 1, 10], [1, 2, 10], [2, 5, 10], [0, 3, 1], [3, 4, 10], [4, 5, 15]];
console.log(minCost(30, edges, [5, 1, 2, 20, 20, 3]));

// ----- Output -----
// 11`,
        },
      ],
    },
  ],
};
