# Moving Stones Until Consecutive II

**Difficulty:** Medium · **Source:** [LeetCode 1040](https://leetcode.com/problems/moving-stones-until-consecutive-ii/)

## Problem

Fewest and most moves to make stones consecutive, always moving an end stone inward.

## Example

```text
input:  [7, 4, 9]
output: [1, 2]
```

## Approach

Maximum: the empty spaces after giving up the smaller end gap. Minimum: **slide a window of width `n`** and count stones outside it.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
