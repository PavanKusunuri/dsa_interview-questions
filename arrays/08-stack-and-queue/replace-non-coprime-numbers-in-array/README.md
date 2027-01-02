# Replace Non-Coprime Numbers in Array

**Difficulty:** Hard · **Source:** [LeetCode 2197](https://leetcode.com/problems/replace-non-coprime-numbers-in-array/)

## Problem

Merge adjacent numbers sharing a factor into their lcm until none remain.

## Example

```text
input:  [6, 4, 3, 2, 7, 6, 2]
output: [12, 7, 6]
```

## Approach

Keep a **stack**; merge the new number with the top while they are not coprime.

## Complexity

- Time: O(n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
