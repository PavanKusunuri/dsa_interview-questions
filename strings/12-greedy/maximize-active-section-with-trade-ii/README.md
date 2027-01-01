# Most Active Sections after One Trade II

**Difficulty:** Hard · **Source:** [LeetCode 3501](https://leetcode.com/problems/maximize-active-section-with-trade-ii/)

## Problem

Answer the same question when the trade must be made inside each query substring.

## Example

```text
input:  "01", [[0, 1]]
output: [1]
```

## Approach

List the zero blocks. A query clips only its **first and last** block; pairs strictly inside are answered by a **sparse table** of adjacent-pair sums.

## Complexity

- Time: O((n + q) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
