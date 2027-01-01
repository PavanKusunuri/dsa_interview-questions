# Length after Alphabet Transformations II

**Difficulty:** Hard · **Source:** [LeetCode 3337](https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/)

## Problem

Each letter becomes the next `nums[letter]` letters, cyclically. Find the length after `t` steps (`t` up to 1e9).

## Example

```text
input:  "abcyy", 2, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2]
output: 7
```

## Approach

One step is a **26 x 26 matrix**. Raise it to the power `t` by repeated squaring, applying it to the count vector.

## Complexity

- Time: O(26^3 log t)
- Space: O(26^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
