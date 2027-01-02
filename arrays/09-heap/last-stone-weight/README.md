# Last Stone Weight

**Difficulty:** Easy · **Source:** [LeetCode 1046](https://leetcode.com/problems/last-stone-weight/)

## Problem

Repeatedly smash the two heaviest stones, keeping the difference. What remains?

## Example

```text
input:  [2, 7, 4, 1, 8, 1]
output: 1
```

## Approach

A **max-heap** gives the two heaviest each time.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
