# Number of Different Subsequences GCDs

**Difficulty:** Hard · **Source:** [LeetCode 1819](https://leetcode.com/problems/number-of-different-subsequences-gcds/)

## Problem

Count the distinct gcds over all subsequences.

## Example

```text
input:  [6, 10, 3]
output: 5
```

## Approach

`g` is achievable if the **gcd of all present multiples of `g`** equals `g`.

## Complexity

- Time: O(max log max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
