# Two Best Non-Overlapping Events

**Difficulty:** Medium · **Source:** [LeetCode 2054](https://leetcode.com/problems/two-best-non-overlapping-events/)

## Problem

Best total value of at most two non-overlapping events.

## Example

```text
input:  [[1, 3, 2], [4, 5, 2], [2, 4, 3]]
output: 4
```

## Approach

Sort by start; for each event add the **best value among events starting after it ends**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
