# Maximum Score of a Split

**Difficulty:** Medium · **Source:** [LeetCode 3788](https://leetcode.com/problems/maximum-score-of-a-split/)

## Problem

Best prefix sum minus the minimum of the rest.

## Example

```text
input:  [10, -1, 3, -4, -5]
output: 17
```

## Approach

Sweep **from the right**, keeping the suffix minimum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
