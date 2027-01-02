# Construct the Lexicographically Largest Valid Sequence

**Difficulty:** Medium · **Source:** [LeetCode 1718](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/)

## Problem

Largest sequence where 1 appears once and every other `i` twice, exactly `i` apart.

## Example

```text
input:  3
output: [3, 1, 2, 3, 2]
```

## Approach

**Backtrack left to right, trying large numbers first**; the first full solution is the answer.

## Complexity

- Time: exponential, fast in practice
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
