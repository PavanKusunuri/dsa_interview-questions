# Visit Array Positions to Maximize Score

**Difficulty:** Medium · **Source:** [LeetCode 2786](https://leetcode.com/problems/visit-array-positions-to-maximize-score/)

## Problem

Best forward walk score with a penalty whenever parity changes.

## Example

```text
input:  [2, 3, 6, 1, 9, 2], 5
output: 13
```

## Approach

Keep the **best score ending on each parity**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
