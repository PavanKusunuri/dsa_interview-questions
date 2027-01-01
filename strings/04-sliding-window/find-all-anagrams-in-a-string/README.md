# Find All Anagrams in a String

**Difficulty:** Medium · **Source:** [LeetCode 438](https://leetcode.com/problems/find-all-anagrams-in-a-string/)

## Problem

Return the start indices of all substrings of `s` that are anagrams of `p`.

## Example

```text
input:  "cbaebabacd", "abc"
output: [0, 6]
```

## Approach

Same fixed-size window as Permutation in String, but record every position where the window matches instead of stopping at the first.

## Complexity

- Time: O(n + m)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
