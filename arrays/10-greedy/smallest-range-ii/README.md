# Smallest Range II

**Difficulty:** Medium · **Source:** [LeetCode 910](https://leetcode.com/problems/smallest-range-ii/)

## Problem

Smallest range after adding or subtracting exactly `k` from every element.

## Example

```text
input:  [1], 0
output: 0
```

## Approach

Sort; some prefix goes up and the rest down. **Try every split point**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
