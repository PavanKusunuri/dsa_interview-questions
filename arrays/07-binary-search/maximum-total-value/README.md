# Maximum Total Value

**Difficulty:** Hard · **Source:** [LeetCode 3971](https://leetcode.com/problems/maximum-total-value/)

## Problem

Best total from `m` picks of values that decay with each pick.

## Example

```text
input:  [6, 5, 4], [2, 1, 1], 4
output: 19
```

## Approach

**Binary search the smallest value worth taking**, then sum the arithmetic series.

## Complexity

- Time: O(n log V)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
