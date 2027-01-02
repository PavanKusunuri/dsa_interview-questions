# Minimum Amount of Time to Fill Cups

**Difficulty:** Easy · **Source:** [LeetCode 2335](https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/)

## Problem

Fewest seconds to fill cups, two different types at a time.

## Example

```text
input:  [1, 4, 2]
output: 4
```

## Approach

Either the largest type is the bottleneck or you pair perfectly: **`max(largest, ceil(total / 2))`**.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
