# Count Anagrams of a Sentence

**Difficulty:** Hard · **Source:** [LeetCode 2514](https://leetcode.com/problems/count-anagrams/)

## Problem

Count the strings made by permuting the letters inside each word, modulo 1e9+7.

## Example

```text
input:  "too hot"
output: 18
```

## Approach

Each word gives a **multinomial** `L! / (count! ...)`. Multiply all denominators and invert once.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
