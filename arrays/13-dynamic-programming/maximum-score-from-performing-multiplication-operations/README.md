# Maximum Score from Performing Multiplication Operations

**Difficulty:** Hard · **Source:** [LeetCode 1770](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/)

## Problem

Take from either end `m` times, each pick multiplied by the next multiplier. Maximise.

## Example

```text
input:  [1, 2, 3], [3, 2, 1]
output: 14
```

## Approach

DP over **(operations done, taken from the left)**; the right count follows.

## Complexity

- Time: O(m^2)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
