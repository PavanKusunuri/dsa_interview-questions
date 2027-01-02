# Maximize Score of Numbers in Ranges

**Difficulty:** Medium · **Source:** [LeetCode 3281](https://leetcode.com/problems/maximize-score-of-numbers-in-ranges/)

## Problem

Largest minimum gap when picking one integer from each interval.

## Example

```text
input:  [6, 0, 3], 2
output: 4
```

## Approach

**Binary search the gap**, placing each pick as low as allowed in sorted order.

## Complexity

- Time: O(n log(range))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
