# Most Visited Sector in  a Circular Track

**Difficulty:** Easy · **Source:** [LeetCode 1560](https://leetcode.com/problems/most-visited-sector-in-a-circular-track/)

## Problem

Which sectors of a circular track are visited most?

## Example

```text
input:  4, [1, 3, 1, 2]
output: [1, 2]
```

## Approach

Full laps cancel out: only the stretch from the **first start to the final end** counts.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
