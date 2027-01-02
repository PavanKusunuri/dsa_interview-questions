# Remove Boxes

**Difficulty:** Hard · **Source:** [LeetCode 546](https://leetcode.com/problems/remove-boxes/)

## Problem

Remove runs of equal boxes for `k * k` points each. Maximise the total.

## Example

```text
input:  [1, 3, 2, 2, 2, 3, 4, 3, 1]
output: 23
```

## Approach

DP over **(left, right, extra)**, where `extra` counts boxes of the same colour attached on the left: remove them now, or first clear a gap to merge them with a later match.

## Complexity

- Time: O(n^4)
- Space: O(n^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
