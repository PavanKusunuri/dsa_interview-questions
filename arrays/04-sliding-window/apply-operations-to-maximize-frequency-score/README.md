# Apply Operations to Maximize Frequency Score

**Difficulty:** Hard · **Source:** [LeetCode 2968](https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/)

## Problem

Largest group that can be made equal with at most `k` unit steps.

## Example

```text
input:  [1, 2, 6, 4], 3
output: 3
```

## Approach

Sort; a window costs the distance to its **median**, found from prefix sums.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
