import type { DayType } from "../Constants/DayType";

export interface QuestionItem {
  question: string;
  explanation: string;
  inputs: string;
  expectedOutput?: string;
  examples?: { input: string; output: string; explanation?: string }[];
  pattern?: string;
  hint?: string;
}

export const javaQuestions: Record<DayType, QuestionItem[]> = {
  "Day 1": [
    {
      question: "Two Sum",
      explanation:
        "Given an integer array nums and an integer target, return the indices of two different elements whose values add up to target. Every input has exactly one valid pair. You cannot use the same element twice, and return the smaller index first.",
      inputs: "nums = [3, 4, 5, 6], target = 7",
      expectedOutput: "[0, 1]",
      examples: [
        {
          input: "nums = [3, 4, 5, 6], target = 7",
          output: "[0, 1]",
          explanation: "nums[0] + nums[1] = 3 + 4 = 7.",
        },
        {
          input: "nums = [4, 5, 6], target = 10",
          output: "[0, 2]",
          explanation: "nums[0] + nums[2] = 4 + 6 = 10.",
        },
        {
          input: "nums = [5, 5], target = 10",
          output: "[0, 1]",
          explanation: "The two equal values are at different indices.",
        },
      ],
    },
    {
      question: "Contains Duplicate",
      explanation:
        "Given an integer array nums, return true if any value appears at least twice. Return false if every element is different.",
      inputs: "nums = [1, 2, 3, 1]",
      expectedOutput: "true",
      examples: [
        {
          input: "nums = [1, 2, 3, 1]",
          output: "true",
          explanation: "1 appears at index 0 and index 3.",
        },
        {
          input: "nums = [1, 2, 3, 4]",
          output: "false",
          explanation: "All values are different.",
        },
        {
          input: "nums = [1, 1, 1, 3, 3]",
          output: "true",
          explanation: "Both 1 and 3 repeat.",
        },
      ],
    },
    {
      question: "Best Time to Buy and Sell Stock",
      explanation:
        "Given an array prices where prices[i] is the stock price on day i, buy on one day and sell on a later day. Return the maximum profit from this single transaction. If no profit is possible, return 0.",
      inputs: "prices = [7, 1, 5, 3, 6, 4]",
      expectedOutput: "5",
      examples: [
        {
          input: "prices = [7, 1, 5, 3, 6, 4]",
          output: "5",
          explanation: "Buy at 1 and sell later at 6: 6 - 1 = 5.",
        },
        {
          input: "prices = [7, 6, 4, 3, 1]",
          output: "0",
          explanation: "The price only falls, so do not trade.",
        },
        {
          input: "prices = [2, 4, 1]",
          output: "2",
          explanation:
            "Buy at 2 and sell at 4. The 1 comes too late to sell higher.",
        },
      ],
    },
  ],

  "Day 2": [
    {
      question: "Product of Array Except Self",
      explanation:
        "Given an integer array nums, return an array answer where answer[i] is the product of all elements except nums[i]. Solve it in O(n) time without using division.",
      inputs: "nums = [1, 2, 3, 4]",
      expectedOutput: "[24, 12, 8, 6]",
      examples: [
        {
          input: "nums = [1, 2, 3, 4]",
          output: "[24, 12, 8, 6]",
          explanation:
            "For index 0: 2 * 3 * 4 = 24. The other positions work the same way.",
        },
        {
          input: "nums = [2, 3, 4]",
          output: "[12, 8, 6]",
          explanation: "[3 * 4, 2 * 4, 2 * 3].",
        },
        {
          input: "nums = [-1, 1, 0, -3, 3]",
          output: "[0, 0, 9, 0, 0]",
          explanation:
            "Only the position of the 0 excludes it: -1 * 1 * -3 * 3 = 9.",
        },
      ],
    },
    {
      question: "Maximum Subarray",
      explanation:
        "Given an integer array nums, find the contiguous subarray with the largest sum and return that sum. The subarray must contain at least one element.",
      inputs: "nums = [-2, 1, -3, 4, -1, 2, 1]",
      expectedOutput: "6",
      examples: [
        {
          input: "nums = [-2, 1, -3, 4, -1, 2, 1]",
          output: "6",
          explanation: "[4, -1, 2, 1] has sum 6.",
        },
        {
          input: "nums = [5, 4, -1, 7, 8]",
          output: "23",
          explanation: "The whole array gives the largest sum.",
        },
        {
          input: "nums = [-3, -1, -2]",
          output: "-1",
          explanation:
            "All values are negative, so pick the largest single element.",
        },
      ],
    },
    {
      question: "Maximum Product Subarray",
      explanation:
        "Given an integer array nums, find the contiguous subarray with the largest product and return that product. The subarray must contain at least one element. Remember that two negatives make a positive.",
      inputs: "nums = [2, 3, -2, 4]",
      expectedOutput: "6",
      examples: [
        {
          input: "nums = [2, 3, -2, 4]",
          output: "6",
          explanation: "[2, 3] has product 6.",
        },
        {
          input: "nums = [-2, 0, -1]",
          output: "0",
          explanation: "-2 and -1 are not adjacent, so the best product is 0.",
        },
        {
          input: "nums = [-2, 3, -4]",
          output: "24",
          explanation: "The whole array: -2 * 3 * -4 = 24.",
        },
      ],
    },
  ],

  "Day 3": [
    {
      question: "Find Minimum in Rotated Sorted Array",
      explanation:
        "An ascending array of unique integers has been rotated some number of times. Return its minimum element in O(log n) time.",
      inputs: "nums = [3, 4, 5, 1, 2]",
      expectedOutput: "1",
      examples: [
        {
          input: "nums = [3, 4, 5, 1, 2]",
          output: "1",
          explanation:
            "The original array [1, 2, 3, 4, 5] was rotated 3 times.",
        },
        {
          input: "nums = [4, 5, 6, 7, 0, 1, 2]",
          output: "0",
          explanation: "The rotation point is at value 0.",
        },
        {
          input: "nums = [11, 13, 15, 17]",
          output: "11",
          explanation:
            "The array is in sorted order, so the first element is smallest.",
        },
      ],
    },
    {
      question: "Longest Consecutive Sequence",
      explanation:
        "Given an unsorted integer array nums, return the length of the longest run of consecutive values (such as 1, 2, 3). Their positions in the array do not matter. Aim for O(n) time.",
      inputs: "nums = [100, 4, 200, 1, 3, 2]",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [100, 4, 200, 1, 3, 2]",
          output: "4",
          explanation: "The longest run is 1, 2, 3, 4.",
        },
        {
          input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
          output: "9",
          explanation:
            "The values 0 through 8 are all present. The duplicate 0 counts once.",
        },
        {
          input: "nums = []",
          output: "0",
          explanation: "An empty array has no sequence.",
        },
      ],
    },
    {
      question: "Remove Duplicates from Sorted Array",
      explanation:
        "Given an array nums sorted in ascending order, remove duplicates in place so each value appears once, keeping the order. Return k, the number of unique values. The first k positions of nums must hold them. Use O(1) extra space.",
      inputs: "nums = [1, 1, 2]",
      expectedOutput: "2; modified array: [1, 2]",
      examples: [
        {
          input: "nums = [1, 1, 2]",
          output: "2; first 2 elements: [1, 2]",
          explanation: "The unique values are 1 and 2.",
        },
        {
          input: "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]",
          output: "5; first 5 elements: [0, 1, 2, 3, 4]",
          explanation: "Values after position 4 are ignored.",
        },
        {
          input: "nums = [1, 2, 3]",
          output: "3; first 3 elements: [1, 2, 3]",
          explanation: "There is nothing to remove.",
        },
      ],
    },
    {
      question: "Range of Each Prefix",
      explanation:
        "Given an integer array values, return an array output where output[i] is the maximum minus the minimum of the elements from index 0 to i.",
      inputs: "values = [6, 2, 8, 5, 10]",
      expectedOutput: "[0, 4, 6, 6, 8]",
      examples: [
        {
          input: "values = [6, 2, 8, 5, 10]",
          output: "[0, 4, 6, 6, 8]",
          explanation: "At the last index: 10 - 2 = 8.",
        },
        {
          input: "values = [3, 3, 3]",
          output: "[0, 0, 0]",
          explanation: "The maximum and minimum are always equal.",
        },
      ],
    },
  ],

  "Day 4": [
    {
      question: "Longest Substring Without Repeating Characters",
      explanation:
        "Given a string s, return the length of the longest substring that has no repeated character. A substring must be contiguous.",
      inputs: 's = "abcabcbb"',
      expectedOutput: "3",
      examples: [
        {
          input: 's = "abcabcbb"',
          output: "3",
          explanation: '"abc" is a longest valid substring.',
        },
        {
          input: 's = "bbbbb"',
          output: "1",
          explanation: 'The best substring is "b".',
        },
        {
          input: 's = "pwwkew"',
          output: "3",
          explanation: '"wke" is valid. "pwke" is not contiguous.',
        },
      ],
    },
    {
      question: "Longest Repeating Character Replacement",
      explanation:
        "Given a string s of uppercase English letters and an integer k, you may change at most k characters to any other uppercase letter. Return the length of the longest substring of identical letters you can get.",
      inputs: 's = "AABABBA", k = 1',
      expectedOutput: "4",
      examples: [
        {
          input: 's = "AABABBA", k = 1',
          output: "4",
          explanation: 'In "AABA", change the B to get "AAAA".',
        },
        {
          input: 's = "ABAB", k = 2',
          output: "4",
          explanation: "Change both A's or both B's.",
        },
        {
          input: 's = "AAAA", k = 0',
          output: "4",
          explanation: "All letters already match.",
        },
      ],
    },
    {
      question: "Minimum Window Substring",
      explanation:
        "Given strings s and t, return the shortest substring of s that contains every character of t, including repeated characters. Order does not matter. If no such substring exists, return an empty string.",
      inputs: 's = "ADOBECODEBANC", t = "ABC"',
      expectedOutput: "BANC",
      examples: [
        {
          input: 's = "ADOBECODEBANC", t = "ABC"',
          output: '"BANC"',
          explanation: "It is the shortest window containing A, B and C.",
        },
        {
          input: 's = "a", t = "a"',
          output: '"a"',
          explanation: "The whole string is the window.",
        },
        {
          input: 's = "a", t = "aa"',
          output: '""',
          explanation: "t needs two a's but s has only one.",
        },
      ],
    },
  ],

  "Day 5": [
    {
      question: "Sliding Window Maximum",
      explanation:
        "Given an integer array nums and a window size k, the window moves from left to right one position at a time. Return an array with the maximum of each window.",
      inputs: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3",
      expectedOutput: "[3, 3, 5, 5, 6, 7]",
      examples: [
        {
          input: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3",
          output: "[3, 3, 5, 5, 6, 7]",
          explanation:
            "The first window [1, 3, -1] gives 3, the next [3, -1, -3] gives 3, and so on.",
        },
        {
          input: "nums = [9, 8, 7], k = 2",
          output: "[9, 8]",
          explanation: "The windows are [9, 8] and [8, 7].",
        },
        {
          input: "nums = [1], k = 1",
          output: "[1]",
          explanation: "There is only one window.",
        },
      ],
    },
    {
      question: "Maximum Sum Subarray of Size K",
      explanation:
        "Given an integer array nums and a positive window size k, calculate the sum of every contiguous subarray of exactly k elements. Store those sums in an array, then report the largest sum and the k values that produced it. If multiple windows tie, any one may be reported.",
      inputs: "nums = [1, 2, 4, 5, 3, 2, 8], k = 3",
      expectedOutput:
        "{windowSums: [7, 11, 12, 10, 13], maxSum: 13, maxWindow: [3, 2, 8]}",
      pattern: "Fixed-Size Sliding Window",
      hint: "Calculate the first window sum, then slide one position by subtracting the outgoing value and adding the incoming value.",
      examples: [
        {
          input: "nums = [1, 2, 4, 5, 3, 2, 8], k = 3",
          output:
            "{windowSums: [7, 11, 12, 10, 13], maxSum: 13, maxWindow: [3, 2, 8]}",
          explanation:
            "The five windows have sums 7, 11, 12, 10 and 13. The largest is 13 from [3, 2, 8].",
        },
        {
          input: "nums = [-4, -2, -5], k = 2",
          output: "{windowSums: [-6, -7], maxSum: -6, maxWindow: [-4, -2]}",
          explanation:
            "Both sums are negative, so the first window is still the maximum.",
        },
      ],
    },
    {
      question: "Find All Duplicates in an Array",
      explanation:
        "Given an array nums of length n, where every value is between 1 and n and appears once or twice, return all values that appear twice, in any order. Aim for O(n) time and O(1) extra space, not counting the result.",
      inputs: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
      expectedOutput: "[2, 3]",
      examples: [
        {
          input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
          output: "[2, 3]",
          explanation: "2 and 3 each appear twice.",
        },
        {
          input: "nums = [1, 1, 2]",
          output: "[1]",
          explanation: "Only 1 repeats.",
        },
        {
          input: "nums = [1]",
          output: "[]",
          explanation: "There are no duplicates.",
        },
      ],
    },
    {
      question: "Remove Element",
      explanation:
        "Given an integer array nums and a value val, remove every occurrence of val in place. Return k, the number of remaining elements. The first k positions of nums must hold them, in any order.",
      inputs: "nums = [3, 2, 2, 3], val = 3",
      expectedOutput: "2; modified array: [2, 2]",
      examples: [
        {
          input: "nums = [3, 2, 2, 3], val = 3",
          output: "2; first 2 elements: [2, 2]",
          explanation: "Both 3s are removed.",
        },
        {
          input: "nums = [0, 1, 2, 2, 3, 0, 4, 2], val = 2",
          output: "5; first 5 elements: [0, 1, 3, 0, 4]",
          explanation: "All three 2s are removed. Any order is accepted.",
        },
        {
          input: "nums = [1], val = 1",
          output: "0; no elements remain",
          explanation: "The only element is removed.",
        },
      ],
    },
  ],

  "Day 6": [
    {
      question: "Valid Anagram",
      explanation:
        "Given strings s and t, return true if t uses exactly the same characters as s, with the same counts, in any order.",
      inputs: 's = "anagram", t = "nagaram"',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "anagram", t = "nagaram"',
          output: "true",
          explanation: "Both have the same letter counts.",
        },
        {
          input: 's = "rat", t = "car"',
          output: "false",
          explanation: "t has c but s has t.",
        },
      ],
    },
    {
      question: "Group Anagrams",
      explanation:
        "Given an array of strings, put words that are anagrams of each other in the same group. Groups and words may be in any order.",
      inputs: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
      expectedOutput: "[[eat, tea, ate], [tan, nat], [bat]]",
      examples: [
        {
          input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
          output: "[[eat, tea, ate], [tan, nat], [bat]]",
          explanation: "Words with the same sorted letters share a group.",
        },
        {
          input: 'strs = [""]',
          output: '[[""]]',
          explanation: "A single empty string forms one group.",
        },
      ],
    },
    {
      question: "First Unique Character in a String",
      explanation:
        "Given a string s, return the index of the first character that appears only once. Return -1 if there is none.",
      inputs: 's = "leetcode"',
      expectedOutput: "0",
      examples: [
        {
          input: 's = "leetcode"',
          output: "0",
          explanation: "l appears once and is at index 0.",
        },
        {
          input: 's = "aabb"',
          output: "-1",
          explanation: "Every character repeats.",
        },
      ],
    },
  ],

  "Day 7": [
    {
      question: "Longest Common Prefix",
      explanation:
        "Given an array of strings, return the longest prefix shared by all of them. Return an empty string if there is none.",
      inputs: 'strs = ["flower", "flow", "flight"]',
      expectedOutput: "fl",
      examples: [
        {
          input: 'strs = ["flower", "flow", "flight"]',
          output: "fl",
          explanation: "All three start with fl.",
        },
        {
          input: 'strs = ["dog", "racecar", "car"]',
          output: '""',
          explanation: "The first letters already differ.",
        },
      ],
    },
    {
      question: "Frequency Tracking",
      explanation:
        "Given an integer array nums, return a map from each distinct value to the number of times it appears.",
      inputs: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
      expectedOutput: "{1: 1, 2: 2, 3: 2, 4: 1, 7: 1, 8: 1}",
      examples: [
        {
          input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
          output: "{1: 1, 2: 2, 3: 2, 4: 1, 7: 1, 8: 1}",
          explanation: "2 and 3 appear twice.",
        },
        {
          input: "nums = [5, 5, 5]",
          output: "{5: 3}",
          explanation: "5 appears three times.",
        },
      ],
    },
    {
      question: "Character Frequency Count",
      explanation:
        "Given a character array, count how many times each distinct character appears. Include characters that appear only once. In Java, use char[] for characters; int[] is for numeric values.",
      inputs: "char[] chars = {'a', 'b', 'c', 'd', 'e', 'a', 'b', 'b', 'f', 'j', 'k', 'a', 't'}",
      expectedOutput: "{a=3, b=3, c=1, d=1, e=1, f=1, j=1, k=1, t=1}",
      pattern: "HashMap / Frequency Counting",
      hint:
        "For each character, increase its count in a Map, using getOrDefault to start unseen characters at zero.",
      examples: [
        {
          input: "char[] chars = {'a', 'b', 'c', 'd', 'e', 'a', 'b', 'b', 'f', 'j', 'k', 'a', 't'}",
          output: "{a=3, b=3, c=1, d=1, e=1, f=1, j=1, k=1, t=1}",
          explanation:
            "a and b each appear three times; all other listed characters appear once.",
        },
        {
          input: "char[] chars = {'x', 'x', 'y'}",
          output: "{x=2, y=1}",
          explanation: "Include y even though it appears only once.",
        },
      ],
    },
    {
      question: "Find the Index of the First Occurrence in a String",
      explanation:
        "Given strings haystack and needle, return the index where needle first appears in haystack, or -1 if it never appears.",
      inputs: 'haystack = "sadbutsad", needle = "sad"',
      expectedOutput: "0",
      examples: [
        {
          input: 'haystack = "sadbutsad", needle = "sad"',
          output: "0",
          explanation: "sad occurs at 0 and 6, so return 0.",
        },
        {
          input: 'haystack = "leetcode", needle = "leeto"',
          output: "-1",
          explanation: "needle is not present.",
        },
      ],
    },
  ],

  "Day 8": [
    {
      question: "Valid Palindrome",
      explanation:
        "Given a string s, convert it to lowercase and ignore everything except letters and digits. Return true if the result reads the same both ways.",
      inputs: 's = "A man, a plan, a canal: Panama"',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "A man, a plan, a canal: Panama"',
          output: "true",
          explanation: "It becomes amanaplanacanalpanama.",
        },
        {
          input: 's = "race a car"',
          output: "false",
          explanation: "raceacar is not a palindrome.",
        },
      ],
    },
    {
      question: "Longest Palindromic Substring",
      explanation:
        "Given a string s, return the longest contiguous substring that is a palindrome. If several tie, any one is accepted.",
      inputs: 's = "babad"',
      expectedOutput: '"bab" or "aba"',
      examples: [
        {
          input: 's = "babad"',
          output: '"bab" or "aba"',
          explanation: "Both have length 3.",
        },
        {
          input: 's = "cbbd"',
          output: '"bb"',
          explanation: "The longest palindrome has even length.",
        },
      ],
    },
    {
      question: "Palindromic Substrings",
      explanation:
        "Given a string s, count its palindromic substrings. Substrings at different positions count separately.",
      inputs: 's = "aaa"',
      expectedOutput: "6",
      examples: [
        {
          input: 's = "aaa"',
          output: "6",
          explanation: "Three of length 1, two of length 2, one of length 3.",
        },
        {
          input: 's = "abc"',
          output: "3",
          explanation: "Only the single letters.",
        },
      ],
    },
  ],

  "Day 9": [
    {
      question: "3Sum",
      explanation:
        "Given an integer array nums, return all unique triplets of values at three different indices that sum to 0. Do not repeat a triplet.",
      inputs: "nums = [-1, 0, 1, 2, -1, -4]",
      expectedOutput: "[[-1, -1, 2], [-1, 0, 1]]",
      examples: [
        {
          input: "nums = [-1, 0, 1, 2, -1, -4]",
          output: "[[-1, -1, 2], [-1, 0, 1]]",
          explanation: "Both triplets sum to 0.",
        },
        {
          input: "nums = [0, 1, 1]",
          output: "[]",
          explanation: "No triplet sums to 0.",
        },
      ],
    },
    {
      question: "Container With Most Water",
      explanation:
        "Given an array height of vertical lines, choose two lines that hold the most water. Area = distance between them * shorter height.",
      inputs: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
      expectedOutput: "49",
      examples: [
        {
          input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
          output: "49",
          explanation: "Indices 1 and 8: 7 * 7 = 49.",
        },
        {
          input: "height = [1, 1]",
          output: "1",
          explanation: "Width 1 * height 1.",
        },
      ],
    },
    {
      question: "Trapping Rain Water",
      explanation:
        "Given bar heights, each of width 1, return the total water trapped between the bars after rain.",
      inputs: "height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
      expectedOutput: "6",
      examples: [
        {
          input: "height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
          output: "6",
          explanation:
            "Water above each bar is min(tallest left, tallest right) minus its height.",
        },
        {
          input: "height = [3, 0, 3]",
          output: "3",
          explanation: "The middle gap holds 3 units.",
        },
      ],
    },
  ],

  "Day 10": [
    {
      question: "Binary Search",
      explanation:
        "Given a sorted array of unique integers and a target, return the target's index, or -1 if absent. Run in O(log n).",
      inputs: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
          output: "4",
          explanation: "nums[4] is 9.",
        },
        {
          input: "nums = [-1, 0, 3, 5, 9, 12], target = 2",
          output: "-1",
          explanation: "2 is not in the array.",
        },
      ],
    },
    {
      question: "Search in Rotated Sorted Array",
      explanation:
        "A sorted array of unique integers has been rotated. Return the index of target, or -1 if absent, in O(log n).",
      inputs: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
          output: "4",
          explanation: "nums[4] is 0.",
        },
        {
          input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 3",
          output: "-1",
          explanation: "3 is not present.",
        },
      ],
    },
    {
      question: "Sqrt(x)",
      explanation:
        "Given a non-negative integer x, return its square root rounded down, without built-in power or square root functions.",
      inputs: "x = 8",
      expectedOutput: "2",
      examples: [
        { input: "x = 8", output: "2", explanation: "The root is about 2.82." },
        { input: "x = 16", output: "4", explanation: "4 * 4 = 16." },
      ],
    },
  ],

  "Day 11": [
    {
      question: "Sum of Two Integers",
      explanation:
        "Given integers a and b, return their sum without using the + or - operators. Use bit operations.",
      inputs: "a = 1, b = 2",
      expectedOutput: "3",
      examples: [
        {
          input: "a = 1, b = 2",
          output: "3",
          explanation: "XOR adds bits and AND finds carries.",
        },
        {
          input: "a = -2, b = 3",
          output: "1",
          explanation: "It must also work with negatives.",
        },
      ],
    },
    {
      question: "Number of 1 Bits",
      explanation:
        "Given a positive integer n, return the number of 1 bits in its binary form.",
      inputs: "n = 11",
      expectedOutput: "3",
      examples: [
        { input: "n = 11", output: "3", explanation: "11 is 1011 in binary." },
        { input: "n = 128", output: "1", explanation: "128 is 10000000." },
      ],
    },
    {
      question: "Missing Number",
      explanation:
        "An array nums holds n distinct numbers from the range 0 to n. Return the one number that is missing.",
      inputs: "nums = [3, 0, 1]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [3, 0, 1]",
          output: "2",
          explanation: "The range is 0 to 3.",
        },
        {
          input: "nums = [0, 1]",
          output: "2",
          explanation: "The missing value is n itself.",
        },
      ],
    },
  ],

  "Day 12": [
    {
      question: "Reverse a Linked List",
      explanation:
        "Given the head of a singly linked list, reverse the links and return the new head.",
      inputs: "head = 1 -> 2 -> 3 -> 4 -> 5",
      expectedOutput: "5 -> 4 -> 3 -> 2 -> 1",
      examples: [
        {
          input: "head = 1 -> 2 -> 3 -> 4 -> 5",
          output: "5 -> 4 -> 3 -> 2 -> 1",
          explanation: "Every next pointer is turned around.",
        },
        {
          input: "head = empty",
          output: "empty",
          explanation: "Nothing to reverse.",
        },
      ],
    },
    {
      question: "Detect Cycle in a Linked List",
      explanation:
        "Given the head of a linked list, return true if following next pointers ever revisits a node.",
      inputs: "head = 3 -> 2 -> 0 -> -4, tail connects to node 2",
      expectedOutput: "true",
      examples: [
        {
          input: "head = 3 -> 2 -> 0 -> -4, tail connects to node 2",
          output: "true",
          explanation: "The tail links back.",
        },
        {
          input: "head = 1 -> 2, no back link",
          output: "false",
          explanation: "The list ends at null.",
        },
      ],
    },
    {
      question: "Merge Two Sorted Lists",
      explanation:
        "Given the heads of two sorted linked lists, splice their nodes into one sorted list and return its head.",
      inputs: "list1 = 1 -> 2 -> 4, list2 = 1 -> 3 -> 4",
      expectedOutput: "1 -> 1 -> 2 -> 3 -> 4 -> 4",
      examples: [
        {
          input: "list1 = 1 -> 2 -> 4, list2 = 1 -> 3 -> 4",
          output: "1 -> 1 -> 2 -> 3 -> 4 -> 4",
          explanation: "Always take the smaller front node.",
        },
        {
          input: "list1 = empty, list2 = 0",
          output: "0",
          explanation: "The other list is returned.",
        },
      ],
    },
  ],

  "Day 13": [
    {
      question: "Remove Nth Node From End of List",
      explanation:
        "Given the head of a linked list and a valid n, remove the nth node counting from the end and return the head.",
      inputs: "head = 1 -> 2 -> 3 -> 4 -> 5, n = 2",
      expectedOutput: "1 -> 2 -> 3 -> 5",
      examples: [
        {
          input: "head = 1 -> 2 -> 3 -> 4 -> 5, n = 2",
          output: "1 -> 2 -> 3 -> 5",
          explanation: "Node 4 is second from the end.",
        },
        {
          input: "head = 1, n = 1",
          output: "empty",
          explanation: "The only node is removed.",
        },
      ],
    },
    {
      question: "Reorder List",
      explanation:
        "Rearrange a list L0..Ln in place into L0, Ln, L1, Ln-1 and so on. Change links, not node values.",
      inputs: "head = 1 -> 2 -> 3 -> 4",
      expectedOutput: "1 -> 4 -> 2 -> 3",
      examples: [
        {
          input: "head = 1 -> 2 -> 3 -> 4",
          output: "1 -> 4 -> 2 -> 3",
          explanation: "Alternate front and back.",
        },
        {
          input: "head = 1 -> 2 -> 3 -> 4 -> 5",
          output: "1 -> 5 -> 2 -> 4 -> 3",
          explanation: "The middle node ends last.",
        },
      ],
    },
    {
      question: "Remove Duplicates from Sorted List",
      explanation:
        "Given the head of a sorted linked list, delete repeated nodes so each value appears once.",
      inputs: "head = 1 -> 1 -> 2 -> 3 -> 3",
      expectedOutput: "1 -> 2 -> 3",
      examples: [
        {
          input: "head = 1 -> 1 -> 2 -> 3 -> 3",
          output: "1 -> 2 -> 3",
          explanation: "Extra 1 and 3 are removed.",
        },
        {
          input: "head = 1 -> 1 -> 1",
          output: "1",
          explanation: "One copy remains.",
        },
      ],
    },
  ],

  "Day 14": [
    {
      question: "Valid Parentheses",
      explanation:
        "Given a string of the characters ()[]{}, return true if every bracket is closed by the same type in the correct order.",
      inputs: 's = "()[]{}"',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "()[]{}"',
          output: "true",
          explanation: "Each pair matches.",
        },
        {
          input: 's = "([)]"',
          output: "false",
          explanation: "The pairs cross each other.",
        },
      ],
    },
    {
      question: "Merge Intervals",
      explanation:
        "Given intervals [start, end], merge all that overlap or touch and return the result.",
      inputs: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      expectedOutput: "[[1,6],[8,10],[15,18]]",
      examples: [
        {
          input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
          output: "[[1,6],[8,10],[15,18]]",
          explanation: "[1,3] and [2,6] overlap.",
        },
        {
          input: "intervals = [[1,4],[4,5]]",
          output: "[[1,5]]",
          explanation: "Touching ends are merged.",
        },
      ],
    },
    {
      question: "Insert Interval",
      explanation:
        "Given sorted, non-overlapping intervals and a new interval, insert it and merge any overlaps, keeping the order.",
      inputs: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
      expectedOutput: "[[1,5],[6,9]]",
      examples: [
        {
          input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
          output: "[[1,5],[6,9]]",
          explanation: "[2,5] merges with [1,3].",
        },
        {
          input: "intervals = [], newInterval = [5,7]",
          output: "[[5,7]]",
          explanation: "It is the only interval.",
        },
      ],
    },
  ],

  "Day 15": [
    {
      question: "Non-overlapping Intervals",
      explanation:
        "Return the minimum number of intervals to remove so the rest do not overlap. Touching ends are allowed.",
      inputs: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
      expectedOutput: "1",
      examples: [
        {
          input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
          output: "1",
          explanation: "Remove [1,3].",
        },
        {
          input: "intervals = [[1,2],[1,2],[1,2]]",
          output: "2",
          explanation: "Only one copy can stay.",
        },
      ],
    },
    {
      question: "Meeting Rooms",
      explanation:
        "Given meeting times [start, end], return true if one person can attend all of them.",
      inputs: "intervals = [[0,30],[5,10],[15,20]]",
      expectedOutput: "false",
      examples: [
        {
          input: "intervals = [[0,30],[5,10],[15,20]]",
          output: "false",
          explanation: "[0,30] clashes with the others.",
        },
        {
          input: "intervals = [[7,10],[2,4]]",
          output: "true",
          explanation: "They do not overlap.",
        },
      ],
    },
    {
      question: "Meeting Rooms II",
      explanation:
        "Given meeting times [start, end], return the minimum number of rooms needed.",
      inputs: "intervals = [[0,30],[5,10],[15,20]]",
      expectedOutput: "2",
      examples: [
        {
          input: "intervals = [[0,30],[5,10],[15,20]]",
          output: "2",
          explanation: "At most two meetings run at once.",
        },
        {
          input: "intervals = [[7,10],[2,4]]",
          output: "1",
          explanation: "One room can host both.",
        },
      ],
    },
  ],

  "Day 16": [
    {
      question: "Maximum Depth of Binary Tree",
      explanation:
        "Given the root of a binary tree, return the number of nodes on the longest root-to-leaf path. Trees are listed level by level.",
      inputs: "root = [3,9,20,null,null,15,7]",
      expectedOutput: "3",
      examples: [
        {
          input: "root = [3,9,20,null,null,15,7]",
          output: "3",
          explanation: "Path 3, 20, 15.",
        },
        {
          input: "root = []",
          output: "0",
          explanation: "An empty tree has depth 0.",
        },
      ],
    },
    {
      question: "Invert / Flip Binary Tree",
      explanation:
        "Swap the left and right child of every node and return the root.",
      inputs: "root = [4,2,7,1,3,6,9]",
      expectedOutput: "[4,7,2,9,6,3,1]",
      examples: [
        {
          input: "root = [4,2,7,1,3,6,9]",
          output: "[4,7,2,9,6,3,1]",
          explanation: "The tree is mirrored.",
        },
        {
          input: "root = [2,1,3]",
          output: "[2,3,1]",
          explanation: "The two children swap.",
        },
      ],
    },
    {
      question: "Same Tree",
      explanation:
        "Given roots p and q, return true if both trees have the same shape and values.",
      inputs: "p = [1,2,3], q = [1,2,3]",
      expectedOutput: "true",
      examples: [
        {
          input: "p = [1,2,3], q = [1,2,3]",
          output: "true",
          explanation: "Every node matches.",
        },
        {
          input: "p = [1,2], q = [1,null,2]",
          output: "false",
          explanation: "The child is on a different side.",
        },
      ],
    },
  ],

  "Day 17": [
    {
      question: "Symmetric Tree",
      explanation:
        "Return true if the tree is a mirror of itself around its center.",
      inputs: "root = [1,2,2,3,4,4,3]",
      expectedOutput: "true",
      examples: [
        {
          input: "root = [1,2,2,3,4,4,3]",
          output: "true",
          explanation: "Both sides mirror each other.",
        },
        {
          input: "root = [1,2,2,null,3,null,3]",
          output: "false",
          explanation: "Both 3s are right children.",
        },
      ],
    },
    {
      question: "Subtree of Another Tree",
      explanation:
        "Return true if some node of root, with all its descendants, matches subRoot exactly.",
      inputs: "root = [3,4,5,1,2], subRoot = [4,1,2]",
      expectedOutput: "true",
      examples: [
        {
          input: "root = [3,4,5,1,2], subRoot = [4,1,2]",
          output: "true",
          explanation: "The subtree at node 4 matches.",
        },
        {
          input: "root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]",
          output: "false",
          explanation: "The extra node 0 breaks the match.",
        },
      ],
    },
    {
      question: "Binary Tree Level Order Traversal",
      explanation:
        "Return node values level by level, left to right, as a list of lists.",
      inputs: "root = [3,9,20,null,null,15,7]",
      expectedOutput: "[[3],[9,20],[15,7]]",
      examples: [
        {
          input: "root = [3,9,20,null,null,15,7]",
          output: "[[3],[9,20],[15,7]]",
          explanation: "One list per level.",
        },
        {
          input: "root = [1]",
          output: "[[1]]",
          explanation: "Only one level.",
        },
      ],
    },
  ],

  "Day 18": [
    {
      question: "Binary Tree Maximum Path Sum",
      explanation:
        "A path is a chain of connected nodes using each at most once; it need not pass through the root. Return the largest path sum.",
      inputs: "root = [-10,9,20,null,null,15,7]",
      expectedOutput: "42",
      examples: [
        {
          input: "root = [-10,9,20,null,null,15,7]",
          output: "42",
          explanation: "15 + 20 + 7.",
        },
        {
          input: "root = [-3]",
          output: "-3",
          explanation: "A path needs at least one node.",
        },
      ],
    },
    {
      question: "Serialize and Deserialize Binary Tree",
      explanation:
        "Write serialize to turn a tree into a string and deserialize to rebuild the identical tree. Any format is allowed.",
      inputs: "root = [1,2,3,null,null,4,5]",
      expectedOutput:
        "Serialized: [1,2,3,null,null,4,5]; deserialization restores the same tree",
      examples: [
        {
          input: "root = [1,2,3,null,null,4,5]",
          output:
            "Serialized: [1,2,3,null,null,4,5]; deserialization restores the same tree",
          explanation: "Null markers preserve the shape.",
        },
        {
          input: "root = []",
          output: "empty tree restored",
          explanation: "Handle a null root.",
        },
      ],
    },
    {
      question: "Construct Binary Tree from Preorder and Inorder Traversal",
      explanation:
        "Given preorder and inorder traversals of a tree with unique values, rebuild and return the tree.",
      inputs: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
      expectedOutput: "[3,9,20,null,null,15,7]",
      examples: [
        {
          input: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
          output: "[3,9,20,null,null,15,7]",
          explanation: "3 is the root and splits the inorder list.",
        },
        {
          input: "preorder = [-1], inorder = [-1]",
          output: "[-1]",
          explanation: "A single node.",
        },
      ],
    },
  ],

  "Day 19": [
    {
      question: "Lowest Common Ancestor of BST",
      explanation:
        "Given a BST and two of its nodes p and q, return the deepest node that has both as descendants. A node counts as its own descendant.",
      inputs: "root = [6,2,8,0,4,7,9], p = 2, q = 8",
      expectedOutput: "6",
      examples: [
        {
          input: "root = [6,2,8,0,4,7,9], p = 2, q = 8",
          output: "6",
          explanation: "They are on opposite sides of 6.",
        },
        {
          input: "root = [6,2,8,0,4,7,9], p = 2, q = 4",
          output: "2",
          explanation: "2 is the ancestor of 4.",
        },
      ],
    },
    {
      question: "Validate Binary Search Tree",
      explanation:
        "Return true if every left subtree holds only smaller values and every right subtree only larger values.",
      inputs: "root = [2,1,3]",
      expectedOutput: "true",
      examples: [
        { input: "root = [2,1,3]", output: "true", explanation: "1 < 2 < 3." },
        {
          input: "root = [5,1,4,null,null,3,6]",
          output: "false",
          explanation: "4 is in the right subtree of 5.",
        },
      ],
    },
    {
      question: "Kth Smallest Element in a BST",
      explanation:
        "Given a BST and k (starting at 1), return the kth smallest value.",
      inputs: "root = [3,1,4,null,2], k = 1",
      expectedOutput: "1",
      examples: [
        {
          input: "root = [3,1,4,null,2], k = 1",
          output: "1",
          explanation: "1 is the smallest.",
        },
        {
          input: "root = [5,3,6,2,4,null,null,1], k = 3",
          output: "3",
          explanation: "Sorted: 1,2,3,4,5,6.",
        },
      ],
    },
  ],

  "Day 20": [
    {
      question: "Set Matrix Zeroes",
      explanation:
        "For every cell that is originally 0, set its whole row and column to 0, in place.",
      inputs: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
      expectedOutput: "[[1,0,1],[0,0,0],[1,0,1]]",
      examples: [
        {
          input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
          output: "[[1,0,1],[0,0,0],[1,0,1]]",
          explanation: "The center clears its row and column.",
        },
        {
          input: "matrix = [[0,1]]",
          output: "[[0,0]]",
          explanation: "The row is cleared.",
        },
      ],
    },
    {
      question: "Spiral Matrix",
      explanation:
        "Return all elements of an m x n matrix in clockwise spiral order from the top left.",
      inputs: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
      expectedOutput: "[1,2,3,6,9,8,7,4,5]",
      examples: [
        {
          input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
          output: "[1,2,3,6,9,8,7,4,5]",
          explanation: "Move right, down, left, up, then inward.",
        },
        {
          input: "matrix = [[1,2],[3,4]]",
          output: "[1,2,4,3]",
          explanation: "One loop.",
        },
      ],
    },
    {
      question: "Rotate Image",
      explanation: "Rotate an n x n matrix 90 degrees clockwise in place.",
      inputs: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
      expectedOutput: "[[7,4,1],[8,5,2],[9,6,3]]",
      examples: [
        {
          input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
          output: "[[7,4,1],[8,5,2],[9,6,3]]",
          explanation: "The first column becomes the first row, reversed.",
        },
        {
          input: "matrix = [[1,2],[3,4]]",
          output: "[[3,1],[4,2]]",
          explanation: "Each value moves a quarter turn.",
        },
      ],
    },
  ],

  "Day 21": [
    {
      question: "Implement Trie (Prefix Tree)",
      explanation:
        "Build a class with insert(word), search(word) for full words, and startsWith(prefix).",
      inputs: 'insert("apple"), search("apple"), startsWith("app")',
      expectedOutput: "search=true, startsWith=true",
      examples: [
        {
          input: 'insert("apple"), search("apple"), startsWith("app")',
          output: "search=true, startsWith=true",
          explanation: "apple was inserted.",
        },
        {
          input: 'insert("apple"), search("app")',
          output: "false",
          explanation: "app is only a prefix.",
        },
      ],
    },
    {
      question: "Add and Search Word",
      explanation:
        "Build a class with addWord and search, where a dot in the search matches any one letter.",
      inputs: 'addWord("bad"), search(".ad")',
      expectedOutput: "true",
      examples: [
        {
          input: 'addWord("bad"), search(".ad")',
          output: "true",
          explanation: "The dot matches b.",
        },
        {
          input: 'addWord("bad"), search("b.")',
          output: "false",
          explanation: "Lengths differ.",
        },
      ],
    },
    {
      question: "Word Search",
      explanation:
        "Return true if word can be traced through horizontally or vertically adjacent cells, using each cell once.",
      inputs:
        "board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = \"ABCCED\"",
      expectedOutput: "true",
      examples: [
        {
          input:
            "board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = \"ABCCED\"",
          output: "true",
          explanation: "An adjacent path spells it.",
        },
        {
          input: 'same board, word = "ABCB"',
          output: "false",
          explanation: "B cannot be reused.",
        },
      ],
    },
  ],

  "Day 22": [
    {
      question: "Top K Frequent Elements",
      explanation: "Return the k most frequent values in nums, in any order.",
      inputs: "nums = [1,1,1,2,2,3], k = 2",
      expectedOutput: "[1,2]",
      examples: [
        {
          input: "nums = [1,1,1,2,2,3], k = 2",
          output: "[1,2]",
          explanation: "1 and 2 occur most.",
        },
        {
          input: "nums = [1], k = 1",
          output: "[1]",
          explanation: "Only one value.",
        },
      ],
    },
    {
      question: "Find Median from Data Stream",
      explanation:
        "Build a class with addNum and findMedian. For an even count, the median is the average of the two middle values.",
      inputs: "addNum(1), addNum(2), findMedian()",
      expectedOutput: "1.5",
      examples: [
        {
          input: "addNum(1), addNum(2), findMedian()",
          output: "1.5",
          explanation: "(1 + 2) / 2.",
        },
        {
          input: "addNum(1), addNum(2), addNum(3), findMedian()",
          output: "2.0",
          explanation: "2 is in the middle.",
        },
      ],
    },
    {
      question: "Kth Largest Element in an Array",
      explanation:
        "Return the kth largest element in sorted order, counting duplicates, without fully sorting.",
      inputs: "nums = [3,2,1,5,6,4], k = 2",
      expectedOutput: "5",
      examples: [
        {
          input: "nums = [3,2,1,5,6,4], k = 2",
          output: "5",
          explanation: "6 is first, 5 is second.",
        },
        {
          input: "nums = [3,2,3,1,2,4,5,5,6], k = 4",
          output: "4",
          explanation: "Order: 6,5,5,4.",
        },
      ],
    },
  ],

  "Day 23": [
    {
      question: "Task Scheduler",
      explanation:
        "Each task takes one time unit. Equal tasks need at least n units between them. Return the minimum total time, including idle units.",
      inputs: "tasks = ['A','A','A','B','B','B'], n = 2",
      expectedOutput: "8",
      examples: [
        {
          input: "tasks = ['A','A','A','B','B','B'], n = 2",
          output: "8",
          explanation: "A B idle A B idle A B.",
        },
        {
          input: "tasks = ['A','A','B'], n = 0",
          output: "3",
          explanation: "No cooldown.",
        },
      ],
    },
    {
      question: "Reorganize String",
      explanation:
        "Rearrange s so no two adjacent characters match. Return any valid result, or an empty string if impossible.",
      inputs: 's = "aab"',
      expectedOutput: '"aba"',
      examples: [
        {
          input: 's = "aab"',
          output: '"aba"',
          explanation: "The a's are separated.",
        },
        { input: 's = "aaab"', output: '""', explanation: "Too many a's." },
      ],
    },
    {
      question: "Merge K Sorted Lists",
      explanation:
        "Given an array of sorted linked lists, merge them into one sorted list.",
      inputs: "lists = [1->4->5, 1->3->4, 2->6]",
      expectedOutput: "1->1->2->3->4->4->5->6",
      examples: [
        {
          input: "lists = [1->4->5, 1->3->4, 2->6]",
          output: "1->1->2->3->4->4->5->6",
          explanation: "Repeatedly take the smallest head.",
        },
        {
          input: "lists = []",
          output: "empty",
          explanation: "Nothing to merge.",
        },
      ],
    },
  ],

  "Day 24": [
    {
      question: "Jump Game",
      explanation:
        "Starting at index 0, nums[i] is the maximum jump length from i. Return true if the last index is reachable.",
      inputs: "nums = [2,3,1,1,4]",
      expectedOutput: "true",
      examples: [
        {
          input: "nums = [2,3,1,1,4]",
          output: "true",
          explanation: "Jump 0 to 1 to 4.",
        },
        {
          input: "nums = [3,2,1,0,4]",
          output: "false",
          explanation: "Every route stops at the 0.",
        },
      ],
    },
    {
      question: "Jump Game II",
      explanation:
        "Return the minimum number of jumps to reach the last index. It is always reachable.",
      inputs: "nums = [2,3,1,1,4]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [2,3,1,1,4]",
          output: "2",
          explanation: "Jump 0 to 1 to 4.",
        },
        {
          input: "nums = [0]",
          output: "0",
          explanation: "Already at the end.",
        },
      ],
    },
    {
      question: "Gas Station",
      explanation:
        "On a circular route, gas[i] is gained at station i and cost[i] is needed to reach the next. Starting empty, return the valid start index or -1. A valid answer is unique.",
      inputs: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
      expectedOutput: "3",
      examples: [
        {
          input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
          output: "3",
          explanation: "Starting at 3 the tank never goes negative.",
        },
        {
          input: "gas = [2,3,4], cost = [3,4,3]",
          output: "-1",
          explanation: "Total gas is less than total cost.",
        },
      ],
    },
  ],

  "Day 25": [
    {
      question: "Hand of Straights",
      explanation:
        "Return true if all cards can be split into groups of groupSize consecutive values.",
      inputs: "hand = [1,2,3,6,2,3,4,7,8], groupSize = 3",
      expectedOutput: "true",
      examples: [
        {
          input: "hand = [1,2,3,6,2,3,4,7,8], groupSize = 3",
          output: "true",
          explanation: "[1,2,3], [2,3,4], [6,7,8].",
        },
        {
          input: "hand = [1,2,3,4,5], groupSize = 4",
          output: "false",
          explanation: "5 cards cannot form groups of 4.",
        },
      ],
    },
    {
      question: "Partition Labels",
      explanation:
        "Split s into as many parts as possible so each letter appears in only one part. Return the part sizes.",
      inputs: 's = "ababcbacadefegdehijhklij"',
      expectedOutput: "[9,7,8]",
      examples: [
        {
          input: 's = "ababcbacadefegdehijhklij"',
          output: "[9,7,8]",
          explanation: "Each part contains all copies of its letters.",
        },
        {
          input: 's = "eccbbbbdec"',
          output: "[10]",
          explanation: "The letters force one part.",
        },
      ],
    },
    {
      question: "Valid Parenthesis String",
      explanation:
        "s contains (, ) and *. Each * may be (, ) or empty. Return true if s can be valid.",
      inputs: 's = "(*)"',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "(*)"',
          output: "true",
          explanation: "Treat * as empty.",
        },
        {
          input: 's = ")("',
          output: "false",
          explanation: "The order is wrong.",
        },
      ],
    },
  ],

  "Day 26": [
    {
      question: "Number of Islands",
      explanation:
        "Count groups of horizontally or vertically connected '1' cells in a grid.",
      inputs: "grid = [['1','1','0'],['1','1','0'],['0','0','1']]",
      expectedOutput: "2",
      examples: [
        {
          input: "grid = [['1','1','0'],['1','1','0'],['0','0','1']]",
          output: "2",
          explanation: "Diagonals do not connect.",
        },
        { input: "grid = [['0']]", output: "0", explanation: "No land." },
      ],
    },
    {
      question: "Clone Graph",
      explanation:
        "Given a node of a connected undirected graph, return a deep copy. Lists show neighbors of nodes 1, 2, 3 and so on.",
      inputs: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
      expectedOutput: "[[2,4],[1,3],[2,4],[1,3]] (deep copy)",
      examples: [
        {
          input: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
          output: "[[2,4],[1,3],[2,4],[1,3]] (deep copy)",
          explanation: "Same links, new node objects.",
        },
        {
          input: "adjList = [[]]",
          output: "[[]]",
          explanation: "One node without neighbors.",
        },
      ],
    },
    {
      question: "Max Area of Island",
      explanation:
        "Return the number of cells in the largest group of 1s connected horizontally or vertically, or 0.",
      inputs: "grid = [[0,0,1,0,0],[0,1,1,0,0],[0,1,0,0,0]]",
      expectedOutput: "4",
      examples: [
        {
          input: "grid = [[0,0,1,0,0],[0,1,1,0,0],[0,1,0,0,0]]",
          output: "4",
          explanation: "Four 1s are connected.",
        },
        { input: "grid = [[0,0]]", output: "0", explanation: "No island." },
      ],
    },
  ],

  "Day 27": [
    {
      question: "Course Schedule",
      explanation:
        "Each pair [a,b] means take b before a. Return true if all courses can be finished.",
      inputs: "numCourses = 2, prerequisites = [[1,0]]",
      expectedOutput: "true",
      examples: [
        {
          input: "numCourses = 2, prerequisites = [[1,0]]",
          output: "true",
          explanation: "Take 0, then 1.",
        },
        {
          input: "numCourses = 2, prerequisites = [[1,0],[0,1]]",
          output: "false",
          explanation: "There is a cycle.",
        },
      ],
    },
    {
      question: "Course Schedule II",
      explanation:
        "Each pair [a,b] means take b before a. Return any valid order, or an empty array if impossible.",
      inputs: "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
      expectedOutput: "[0,1,2,3]",
      examples: [
        {
          input: "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
          output: "[0,1,2,3]",
          explanation: "[0,2,1,3] is also valid.",
        },
        {
          input: "numCourses = 2, prerequisites = [[1,0],[0,1]]",
          output: "[]",
          explanation: "There is a cycle.",
        },
      ],
    },
    {
      question: "Graph Valid Tree",
      explanation:
        "Given n nodes and undirected edges, return true if the graph is connected and has no cycle.",
      inputs: "n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]",
      expectedOutput: "true",
      examples: [
        {
          input: "n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]",
          output: "true",
          explanation: "Connected with no cycle.",
        },
        {
          input: "n = 4, edges = [[0,1],[2,3]]",
          output: "false",
          explanation: "It is disconnected.",
        },
      ],
    },
  ],

  "Day 28": [
    {
      question: "Number of Connected Components",
      explanation:
        "Given n nodes and undirected edges, return the number of connected groups.",
      inputs: "n = 5, edges = [[0,1],[1,2],[3,4]]",
      expectedOutput: "2",
      examples: [
        {
          input: "n = 5, edges = [[0,1],[1,2],[3,4]]",
          output: "2",
          explanation: "{0,1,2} and {3,4}.",
        },
        {
          input: "n = 3, edges = []",
          output: "3",
          explanation: "Each node is alone.",
        },
      ],
    },
    {
      question: "Pacific Atlantic Water Flow",
      explanation:
        "Water flows to equal or lower neighbors. The Pacific touches the top and left edges, the Atlantic the bottom and right. Return cells that can reach both.",
      inputs: "heights = [[1,2,2,3,5],[3,2,3,4,4]]",
      expectedOutput: "[[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4]]",
      examples: [
        {
          input: "heights = [[1,2,2,3,5],[3,2,3,4,4]]",
          output: "[[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4]]",
          explanation: "Every cell except [0,0] reaches both.",
        },
        {
          input: "heights = [[1]]",
          output: "[[0,0]]",
          explanation: "The cell touches both oceans.",
        },
      ],
    },
    {
      question: "Rotting Oranges",
      explanation:
        "0 is empty, 1 fresh, 2 rotten. Each minute rot spreads to adjacent fresh oranges. Return minutes until none are fresh, or -1.",
      inputs: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
      expectedOutput: "4",
      examples: [
        {
          input: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
          output: "4",
          explanation: "The last orange rots at minute 4.",
        },
        {
          input: "grid = [[2,0,1]]",
          output: "-1",
          explanation: "The fresh orange is cut off.",
        },
      ],
    },
  ],

  "Day 29": [
    {
      question: "Combination Sum",
      explanation:
        "Given distinct positive candidates, return unique combinations summing to target. A number may be reused.",
      inputs: "candidates = [2,3,6,7], target = 7",
      expectedOutput: "[[2,2,3],[7]]",
      examples: [
        {
          input: "candidates = [2,3,6,7], target = 7",
          output: "[[2,2,3],[7]]",
          explanation: "Both sum to 7.",
        },
        {
          input: "candidates = [2], target = 1",
          output: "[]",
          explanation: "Impossible.",
        },
      ],
    },
    {
      question: "Combination Sum II",
      explanation:
        "Return unique combinations summing to target, using each array element at most once.",
      inputs: "candidates = [10,1,2,7,6,1,5], target = 8",
      expectedOutput: "[[1,1,6],[1,2,5],[1,7],[2,6]]",
      examples: [
        {
          input: "candidates = [10,1,2,7,6,1,5], target = 8",
          output: "[[1,1,6],[1,2,5],[1,7],[2,6]]",
          explanation: "The two 1s are separate elements.",
        },
        {
          input: "candidates = [2,5,2,1,2], target = 5",
          output: "[[1,2,2],[5]]",
          explanation: "No repeated combinations.",
        },
      ],
    },
    {
      question: "Subsets",
      explanation:
        "Given unique integers, return every possible subset in any order, without duplicates.",
      inputs: "nums = [1,2,3]",
      expectedOutput: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
      examples: [
        {
          input: "nums = [1,2,3]",
          output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
          explanation: "There are 8 subsets.",
        },
        {
          input: "nums = [0]",
          output: "[[],[0]]",
          explanation: "Empty and full.",
        },
      ],
    },
  ],

  "Day 30": [
    {
      question: "Permutations",
      explanation: "Given distinct integers, return all possible orderings.",
      inputs: "nums = [1,2,3]",
      expectedOutput: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      examples: [
        {
          input: "nums = [1,2,3]",
          output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
          explanation: "There are 6 orderings.",
        },
        {
          input: "nums = [0,1]",
          output: "[[0,1],[1,0]]",
          explanation: "Two orderings.",
        },
      ],
    },
    {
      question: "Letter Combinations of a Phone Number",
      explanation:
        "Given digits 2-9, return all letter strings from a phone keypad. Empty input gives an empty list.",
      inputs: 'digits = "23"',
      expectedOutput: "[ad,ae,af,bd,be,bf,cd,ce,cf]",
      examples: [
        {
          input: 'digits = "23"',
          output: "[ad,ae,af,bd,be,bf,cd,ce,cf]",
          explanation: "2 is abc and 3 is def.",
        },
        { input: 'digits = "2"', output: "[a,b,c]", explanation: "One digit." },
      ],
    },
    {
      question: "Word Search II",
      explanation:
        "Return all listed words that can be traced through adjacent cells, using each cell once per word.",
      inputs:
        "board = [['o','a','a','n'],['e','t','a','e']], words = [\"oath\",\"pea\",\"eat\",\"rain\"]",
      expectedOutput: "[eat]",
      examples: [
        {
          input:
            "board = [['o','a','a','n'],['e','t','a','e']], words = [\"oath\",\"pea\",\"eat\",\"rain\"]",
          output: "[eat]",
          explanation: "Only eat can be traced; there is no h for oath.",
        },
        {
          input: "board = [['a','b']], words = [\"ab\",\"aba\"]",
          output: "[ab]",
          explanation: "aba would reuse a cell.",
        },
      ],
    },
  ],

  "Day 31": [
    {
      question: "Climbing Stairs",
      explanation:
        "You climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.",
      inputs: "n = 3",
      expectedOutput: "3",
      examples: [
        { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, 2+1." },
        { input: "n = 2", output: "2", explanation: "1+1 or 2." },
      ],
    },
    {
      question: "House Robber",
      explanation:
        "nums holds the money in each house in a row. Return the maximum you can take without choosing adjacent houses.",
      inputs: "nums = [1,2,3,1]",
      expectedOutput: "4",
      examples: [
        { input: "nums = [1,2,3,1]", output: "4", explanation: "1 + 3." },
        {
          input: "nums = [2,7,9,3,1]",
          output: "12",
          explanation: "2 + 9 + 1.",
        },
      ],
    },
    {
      question: "House Robber II",
      explanation:
        "The houses form a circle, so first and last are adjacent. Return the maximum without choosing adjacent houses.",
      inputs: "nums = [2,3,2]",
      expectedOutput: "3",
      examples: [
        {
          input: "nums = [2,3,2]",
          output: "3",
          explanation: "The two 2s are neighbors.",
        },
        { input: "nums = [1,2,3,1]", output: "4", explanation: "1 + 3." },
      ],
    },
  ],

  "Day 32": [
    {
      question: "Coin Change",
      explanation:
        "Given coin values with unlimited supply, return the fewest coins that make amount, or -1.",
      inputs: "coins = [1,2,5], amount = 11",
      expectedOutput: "3",
      examples: [
        {
          input: "coins = [1,2,5], amount = 11",
          output: "3",
          explanation: "5 + 5 + 1.",
        },
        {
          input: "coins = [2], amount = 3",
          output: "-1",
          explanation: "An odd amount is impossible.",
        },
      ],
    },
    {
      question: "Longest Increasing Subsequence",
      explanation:
        "Return the length of the longest strictly increasing subsequence. Elements need not be adjacent.",
      inputs: "nums = [10,9,2,5,3,7,101,18]",
      expectedOutput: "4",
      examples: [
        {
          input: "nums = [10,9,2,5,3,7,101,18]",
          output: "4",
          explanation: "2,3,7,101.",
        },
        {
          input: "nums = [7,7,7]",
          output: "1",
          explanation: "Equal values do not increase.",
        },
      ],
    },
    {
      question: "Unique Paths",
      explanation:
        "From the top left of an m x n grid, moving only right or down, count paths to the bottom right.",
      inputs: "m = 3, n = 7",
      expectedOutput: "28",
      examples: [
        {
          input: "m = 3, n = 7",
          output: "28",
          explanation: "Choose 2 down moves out of 8.",
        },
        { input: "m = 3, n = 2", output: "3", explanation: "Three paths." },
      ],
    },
  ],

  "Day 33": [
    {
      question: "Longest Common Subsequence",
      explanation:
        "Return the length of the longest subsequence common to both strings, keeping order.",
      inputs: 'text1 = "abcde", text2 = "ace"',
      expectedOutput: "3",
      examples: [
        {
          input: 'text1 = "abcde", text2 = "ace"',
          output: "3",
          explanation: "ace.",
        },
        {
          input: 'text1 = "abc", text2 = "def"',
          output: "0",
          explanation: "Nothing is shared.",
        },
      ],
    },
    {
      question: "Word Break Problem",
      explanation:
        "Return true if s can be split entirely into dictionary words. Words may be reused.",
      inputs: 's = "leetcode", wordDict = ["leet","code"]',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "leetcode", wordDict = ["leet","code"]',
          output: "true",
          explanation: "leet + code.",
        },
        {
          input:
            's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]',
          output: "false",
          explanation: "No split covers everything.",
        },
      ],
    },
    {
      question: "Decode Ways",
      explanation:
        "With A=1 to Z=26, count the ways to decode a digit string. Leading zeros are invalid.",
      inputs: 's = "12"',
      expectedOutput: "2",
      examples: [
        { input: 's = "12"', output: "2", explanation: "AB or L." },
        { input: 's = "06"', output: "0", explanation: "06 is invalid." },
      ],
    },
  ],

  "Day 34": [
    {
      question: "Longest Palindromic Subsequence",
      explanation:
        "Return the length of the longest palindromic subsequence. Characters need not be adjacent.",
      inputs: 's = "bbbab"',
      expectedOutput: "4",
      examples: [
        { input: 's = "bbbab"', output: "4", explanation: "bbbb." },
        { input: 's = "cbbd"', output: "2", explanation: "bb." },
      ],
    },
    {
      question: "Edit Distance",
      explanation:
        "Return the minimum inserts, deletes or replacements needed to turn word1 into word2.",
      inputs: 'word1 = "horse", word2 = "ros"',
      expectedOutput: "3",
      examples: [
        {
          input: 'word1 = "horse", word2 = "ros"',
          output: "3",
          explanation: "One replace and two deletes.",
        },
        {
          input: 'word1 = "", word2 = "abc"',
          output: "3",
          explanation: "Three inserts.",
        },
      ],
    },
    {
      question: "0/1 Knapsack Problem",
      explanation:
        "Each item can be taken once or not at all. Return the maximum value within the weight capacity.",
      inputs: "weights = [1,2,3], values = [6,10,12], capacity = 5",
      expectedOutput: "22",
      examples: [
        {
          input: "weights = [1,2,3], values = [6,10,12], capacity = 5",
          output: "22",
          explanation: "Take weights 2 and 3.",
        },
        {
          input: "weights = [4], values = [10], capacity = 3",
          output: "0",
          explanation: "The item is too heavy.",
        },
      ],
    },
  ],

  "Day 35": [
    {
      question: "Partition Equal Subset Sum",
      explanation:
        "Return true if the positive integers can be split into two groups with equal sums.",
      inputs: "nums = [1,5,11,5]",
      expectedOutput: "true",
      examples: [
        {
          input: "nums = [1,5,11,5]",
          output: "true",
          explanation: "[11] and [1,5,5].",
        },
        {
          input: "nums = [1,2,3,5]",
          output: "false",
          explanation: "The total is odd.",
        },
      ],
    },
    {
      question: "Target Sum",
      explanation:
        "Put + or - before every number and count the expressions equal to target.",
      inputs: "nums = [1,1,1,1,1], target = 3",
      expectedOutput: "5",
      examples: [
        {
          input: "nums = [1,1,1,1,1], target = 3",
          output: "5",
          explanation: "Exactly one of the five is negative.",
        },
        { input: "nums = [1], target = 1", output: "1", explanation: "+1." },
      ],
    },
    {
      question: "Interleaving String",
      explanation:
        "Return true if s3 can be formed by merging s1 and s2 while keeping each string's order.",
      inputs: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"',
      expectedOutput: "true",
      examples: [
        {
          input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"',
          output: "true",
          explanation: "Both orders are preserved.",
        },
        {
          input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbbaccc"',
          output: "false",
          explanation: "No valid merge exists.",
        },
      ],
    },
  ],

  "Day 36": [
    {
      question: "Burst Balloons",
      explanation:
        "Bursting balloon i earns left * nums[i] * right using current neighbors; missing neighbors count as 1. Return the maximum coins.",
      inputs: "nums = [3,1,5,8]",
      expectedOutput: "167",
      examples: [
        {
          input: "nums = [3,1,5,8]",
          output: "167",
          explanation: "Burst values 1, 5, 3, 8.",
        },
        {
          input: "nums = [1,5]",
          output: "10",
          explanation: "Burst 1 first: 5 + 5.",
        },
      ],
    },
    {
      question: "Regular Expression Matching",
      explanation:
        "Match the whole string against pattern p, where . is any character and * means zero or more of the preceding element.",
      inputs: 's = "aa", p = "a*"',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "aa", p = "a*"',
          output: "true",
          explanation: "a repeats twice.",
        },
        {
          input: 's = "aa", p = "a"',
          output: "false",
          explanation: "Only one a is matched.",
        },
      ],
    },
    {
      question: "Wildcard Matching",
      explanation:
        "Match the whole string, where ? is one character and * is any sequence, including empty.",
      inputs: 's = "adceb", p = "*a*b"',
      expectedOutput: "true",
      examples: [
        {
          input: 's = "adceb", p = "*a*b"',
          output: "true",
          explanation: "The second * covers dce.",
        },
        {
          input: 's = "cb", p = "?a"',
          output: "false",
          explanation: "a does not match b.",
        },
      ],
    },
  ],

  "Day 37": [
    {
      question: "Network Delay Time",
      explanation:
        "Edges [u,v,w] are directed with travel time w. Nodes are 1 to n. Return when all receive a signal from k, or -1.",
      inputs: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
      expectedOutput: "2",
      examples: [
        {
          input: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
          output: "2",
          explanation: "Node 4 is reached last.",
        },
        {
          input: "times = [[1,2,1]], n = 2, k = 2",
          output: "-1",
          explanation: "Node 1 is unreachable.",
        },
      ],
    },
    {
      question: "Cheapest Flights Within K Stops",
      explanation:
        "Flights are [from,to,price]. Return the cheapest price from src to dst with at most k stops, or -1.",
      inputs:
        "n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1",
      expectedOutput: "200",
      examples: [
        {
          input:
            "n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1",
          output: "200",
          explanation: "Go through city 1.",
        },
        {
          input: "same flights, src = 0, dst = 2, k = 0",
          output: "500",
          explanation: "Only the direct flight.",
        },
      ],
    },
    {
      question: "Path With Minimum Effort",
      explanation:
        "Moving in four directions from top left to bottom right, effort is the largest height difference on a path. Return the minimum.",
      inputs: "heights = [[1,2,2],[3,8,2],[5,3,5]]",
      expectedOutput: "2",
      examples: [
        {
          input: "heights = [[1,2,2],[3,8,2],[5,3,5]]",
          output: "2",
          explanation: "Path 1,3,5,3,5.",
        },
        {
          input: "heights = [[1,2,3],[3,8,4],[5,3,5]]",
          output: "1",
          explanation: "Path 1,2,3,4,5.",
        },
      ],
    },
  ],

  "Day 38": [
    {
      question: "Reconstruct Itinerary",
      explanation:
        "Use every ticket exactly once, starting at JFK. If several routes work, return the lexicographically smallest.",
      inputs:
        'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
      expectedOutput: "[JFK, MUC, LHR, SFO, SJC]",
      examples: [
        {
          input:
            'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
          output: "[JFK, MUC, LHR, SFO, SJC]",
          explanation: "Follow the tickets.",
        },
        {
          input: 'tickets = [["JFK","B"],["JFK","A"],["A","JFK"]]',
          output: "[JFK, A, JFK, B]",
          explanation: "All tickets are used.",
        },
      ],
    },
    {
      question: "Min Cost to Connect All Points",
      explanation:
        "Connecting two points costs their Manhattan distance. Return the minimum cost to connect all.",
      inputs: "points = [[0,0],[2,2],[3,10],[5,2],[7,0]]",
      expectedOutput: "20",
      examples: [
        {
          input: "points = [[0,0],[2,2],[3,10],[5,2],[7,0]]",
          output: "20",
          explanation: "This is a minimum spanning tree.",
        },
        {
          input: "points = [[0,0]]",
          output: "0",
          explanation: "Nothing to connect.",
        },
      ],
    },
    {
      question: "Swim in Rising Water",
      explanation:
        "At time t you may move between adjacent cells with height at most t. Return the earliest time to get from top left to bottom right.",
      inputs: "grid = [[0,2],[1,3]]",
      expectedOutput: "3",
      examples: [
        {
          input: "grid = [[0,2],[1,3]]",
          output: "3",
          explanation: "The destination has height 3.",
        },
        { input: "grid = [[0]]", output: "0", explanation: "Already there." },
      ],
    },
  ],

  "Day 39": [
    {
      question: "LRU Cache",
      explanation:
        "Build get and put in O(1). get returns -1 if missing. When over capacity, evict the least recently used key.",
      inputs: "capacity 2: put(1,1), put(2,2), get(1), put(3,3), get(2)",
      expectedOutput: "get(1)=1, get(2)=-1",
      examples: [
        {
          input: "capacity 2: put(1,1), put(2,2), get(1), put(3,3), get(2)",
          output: "get(1)=1, get(2)=-1",
          explanation: "Key 2 is evicted.",
        },
        {
          input: "capacity 1: put(1,1), put(2,2), get(1)",
          output: "-1",
          explanation: "Key 1 is evicted.",
        },
      ],
    },
    {
      question: "LFU Cache",
      explanation:
        "Build get and put in O(1). Evict the least frequently used key, breaking ties by least recent use.",
      inputs: "capacity 2: put(1,1), put(2,2), get(1), put(3,3), get(2)",
      expectedOutput: "get(1)=1, get(2)=-1",
      examples: [
        {
          input: "capacity 2: put(1,1), put(2,2), get(1), put(3,3), get(2)",
          output: "get(1)=1, get(2)=-1",
          explanation: "Key 2 has the lower frequency.",
        },
        {
          input: "capacity 0: put(1,1), get(1)",
          output: "-1",
          explanation: "Nothing can be stored.",
        },
      ],
    },
    {
      question: "Design Twitter",
      explanation:
        "Build postTweet, getNewsFeed, follow and unfollow. The feed has the 10 newest tweet IDs from the user and followees.",
      inputs:
        "postTweet(1,5), getNewsFeed(1), follow(1,2), postTweet(2,6), getNewsFeed(1)",
      expectedOutput: "[5], then [6, 5]",
      examples: [
        {
          input:
            "postTweet(1,5), getNewsFeed(1), follow(1,2), postTweet(2,6), getNewsFeed(1)",
          output: "[5], then [6, 5]",
          explanation: "Newest comes first.",
        },
        {
          input: "follow(1,2), postTweet(2,6), unfollow(1,2), getNewsFeed(1)",
          output: "[]",
          explanation: "Unfollowed tweets disappear.",
        },
      ],
    },
  ],

  "Day 40": [
    {
      question: "Encode and Decode Strings",
      explanation:
        "Write encode (list to one string) and decode (back to the list). Strings may contain any character.",
      inputs: 'strs = ["Hello","World"]',
      expectedOutput: '["Hello", "World"]',
      examples: [
        {
          input: 'strs = ["Hello","World"]',
          output: '["Hello", "World"]',
          explanation: "A length prefix keeps boundaries safe.",
        },
        {
          input: 'strs = ["a#b",""]',
          output: '["a#b", ""]',
          explanation: "Symbols and empty strings survive.",
        },
      ],
    },
    {
      question: "Reverse Words in a String",
      explanation:
        "Return the words in reverse order, separated by one space, with no outer spaces.",
      inputs: 's = "  the sky is blue  "',
      expectedOutput: '"blue is sky the"',
      examples: [
        {
          input: 's = "  the sky is blue  "',
          output: '"blue is sky the"',
          explanation: "Extra spaces are removed.",
        },
        {
          input: 's = "a good   example"',
          output: '"example good a"',
          explanation: "Spaces are collapsed.",
        },
      ],
    },
    {
      question: "Largest Rectangle in Histogram",
      explanation:
        "Bars have width 1. Return the largest rectangle area within the histogram.",
      inputs: "heights = [2,1,5,6,2,3]",
      expectedOutput: "10",
      examples: [
        {
          input: "heights = [2,1,5,6,2,3]",
          output: "10",
          explanation: "Bars 5 and 6: 5 * 2.",
        },
        {
          input: "heights = [2,4]",
          output: "4",
          explanation: "Either choice gives 4.",
        },
      ],
    },
  ],

  "Day 41": [
    {
      question: "Alien Dictionary",
      explanation:
        "Words are sorted by an unknown alphabet. Return a valid letter order, or an empty string if contradictory.",
      inputs: 'words = ["wrt","wrf","er","ett","rftt"]',
      expectedOutput: '"wertf"',
      examples: [
        {
          input: 'words = ["wrt","wrf","er","ett","rftt"]',
          output: '"wertf"',
          explanation: "Compare neighboring words.",
        },
        {
          input: 'words = ["z","x","z"]',
          output: '""',
          explanation: "The order is cyclic.",
        },
      ],
    },
    {
      question: "Palindrome Pairs",
      explanation:
        "Given unique words, return all index pairs [i,j], i != j, where words[i] + words[j] is a palindrome.",
      inputs: 'words = ["abcd","dcba","lls","s","sssll"]',
      expectedOutput: "[[0,1],[1,0],[3,2],[2,4]]",
      examples: [
        {
          input: 'words = ["abcd","dcba","lls","s","sssll"]',
          output: "[[0,1],[1,0],[3,2],[2,4]]",
          explanation: "Each concatenation reads both ways.",
        },
        {
          input: 'words = ["a",""]',
          output: "[[0,1],[1,0]]",
          explanation: "Joining with empty gives a.",
        },
      ],
    },
    {
      question: "Minimum Window Substring",
      explanation:
        "Revision: return the shortest substring of s containing all characters of t with their counts, or empty.",
      inputs: 's = "ADOBECODEBANC", t = "ABC"',
      expectedOutput: '"BANC"',
      examples: [
        {
          input: 's = "ADOBECODEBANC", t = "ABC"',
          output: '"BANC"',
          explanation: "Shortest valid window.",
        },
        {
          input: 's = "a", t = "aa"',
          output: '""',
          explanation: "Not enough a's.",
        },
      ],
    },
  ],

  "Day 42": [
    {
      question: "Count of Smaller Numbers After Self",
      explanation:
        "For each element, return how many elements to its right are strictly smaller.",
      inputs: "nums = [5,2,6,1]",
      expectedOutput: "[2,1,1,0]",
      examples: [
        {
          input: "nums = [5,2,6,1]",
          output: "[2,1,1,0]",
          explanation: "5 has 2 and 1 after it.",
        },
        {
          input: "nums = [-1,-1]",
          output: "[0,0]",
          explanation: "Equal values do not count.",
        },
      ],
    },
    {
      question: "Reverse Pairs",
      explanation:
        "Count pairs i < j where nums[i] > 2 * nums[j]. Watch for integer overflow.",
      inputs: "nums = [1,3,2,3,1]",
      expectedOutput: "2",
      examples: [
        {
          input: "nums = [1,3,2,3,1]",
          output: "2",
          explanation: "Both 3s pair with the last 1.",
        },
        {
          input: "nums = [2,4,3,5,1]",
          output: "3",
          explanation: "4, 3 and 5 pair with 1.",
        },
      ],
    },
    {
      question: "Maximum Profit in Job Scheduling",
      explanation:
        "Choose non-overlapping jobs for maximum profit. A job may start when another ends.",
      inputs:
        "startTime = [1,2,3,3], endTime = [3,4,5,6], profit = [50,10,40,70]",
      expectedOutput: "120",
      examples: [
        {
          input:
            "startTime = [1,2,3,3], endTime = [3,4,5,6], profit = [50,10,40,70]",
          output: "120",
          explanation: "Take profits 50 and 70.",
        },
        {
          input: "startTime = [1,1,1], endTime = [2,3,4], profit = [5,6,4]",
          output: "6",
          explanation: "All overlap.",
        },
      ],
    },
  ],

  "Day 43": [
    {
      question: "Reverse Integer",
      explanation:
        "Reverse the digits of a 32-bit signed integer. Return 0 if the result overflows.",
      inputs: "x = -123",
      expectedOutput: "-321",
      examples: [
        { input: "x = -123", output: "-321", explanation: "The sign is kept." },
        {
          input: "x = 120",
          output: "21",
          explanation: "The leading zero is dropped.",
        },
      ],
    },
    {
      question: "Counting Bits",
      explanation:
        "Return an array where position i is the number of 1 bits in i, for 0 to n.",
      inputs: "n = 2",
      expectedOutput: "[0,1,1]",
      examples: [
        { input: "n = 2", output: "[0,1,1]", explanation: "0, 1 and 10." },
        {
          input: "n = 5",
          output: "[0,1,1,2,1,2]",
          explanation: "One count per number.",
        },
      ],
    },
    {
      question: "Reverse Bits",
      explanation: "Reverse all 32 bits of an integer and return the result.",
      inputs: "n = 00000010100101000001111010011100 (binary)",
      expectedOutput: "964176192",
      examples: [
        {
          input: "n = 00000010100101000001111010011100 (binary)",
          output: "964176192",
          explanation: "The bit order is mirrored.",
        },
        { input: "n = 0", output: "0", explanation: "All bits are zero." },
      ],
    },
  ],

  "Day 44": [
    {
      question: "Trapping Rain Water II",
      explanation:
        "Given a 2D height map of unit cells, return the volume of water trapped after rain.",
      inputs: "heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]",
      expectedOutput: "4",
      examples: [
        {
          input: "heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]",
          output: "4",
          explanation: "Water collects in inner cells.",
        },
        {
          input: "heightMap = [[1,1],[1,1]]",
          output: "0",
          explanation: "Boundary cells hold nothing.",
        },
      ],
    },
    {
      question: "Median of Two Sorted Arrays",
      explanation:
        "Return the median of two sorted arrays in O(log(m+n)) time.",
      inputs: "nums1 = [1,3], nums2 = [2]",
      expectedOutput: "2.0",
      examples: [
        {
          input: "nums1 = [1,3], nums2 = [2]",
          output: "2.0",
          explanation: "Merged: 1,2,3.",
        },
        {
          input: "nums1 = [1,2], nums2 = [3,4]",
          output: "2.5",
          explanation: "(2 + 3) / 2.",
        },
      ],
    },
    {
      question: "Merge Sort",
      explanation:
        "Implement merge sort to sort an array in ascending order in O(n log n).",
      inputs: "nums = [38,27,43,3,9,82,10]",
      expectedOutput: "[3,9,10,27,38,43,82]",
      examples: [
        {
          input: "nums = [38,27,43,3,9,82,10]",
          output: "[3,9,10,27,38,43,82]",
          explanation: "Split, sort and merge.",
        },
        {
          input: "nums = [2,1,2]",
          output: "[1,2,2]",
          explanation: "Duplicates are kept.",
        },
      ],
    },
  ],

  "Day 45": [
    {
      question: "Sliding Window Maximum",
      explanation: "Revision: return the maximum of every window of size k.",
      inputs: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      expectedOutput: "[3,3,5,5,6,7]",
      examples: [
        {
          input: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
          output: "[3,3,5,5,6,7]",
          explanation: "One maximum per window.",
        },
        {
          input: "nums = [4,2], k = 2",
          output: "[4]",
          explanation: "One window.",
        },
      ],
    },
    {
      question: "Binary Tree Maximum Path Sum",
      explanation:
        "Revision: return the largest sum of any non-empty connected path.",
      inputs: "root = [1,2,3]",
      expectedOutput: "6",
      examples: [
        { input: "root = [1,2,3]", output: "6", explanation: "2 + 1 + 3." },
        {
          input: "root = [2,-1]",
          output: "2",
          explanation: "Skip the negative child.",
        },
      ],
    },
    {
      question: "Minimum Window Substring",
      explanation:
        "Revision: return the shortest substring of s containing all characters of t with their counts, or empty.",
      inputs: 's = "a", t = "a"',
      expectedOutput: '"a"',
      examples: [
        {
          input: 's = "a", t = "a"',
          output: '"a"',
          explanation: "Exact match.",
        },
        {
          input: 's = "ab", t = "b"',
          output: '"b"',
          explanation: "Only b is needed.",
        },
      ],
    },
  ],
};
