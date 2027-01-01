# Time to Restore the Word I

**Difficulty:** Medium · **Source:** [LeetCode 3029](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/)

## Problem

Each second remove the first `k` letters and append any `k` letters. How soon can the word be restored?

## Example

```text
input:  "abacaba", 3
output: 2
```

## Approach

After `t` seconds the rest of the original, from `t * k`, must be a **prefix** of the word (or be empty).

## Complexity

- Time: O(n^2 / k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
