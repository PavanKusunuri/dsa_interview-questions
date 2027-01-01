# Time to Collect Garbage

**Difficulty:** Medium · **Source:** [LeetCode 2391](https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/)

## Problem

Three trucks each collect one type. Each unit takes a minute, plus travel up to the last house with that type.

## Example

```text
input:  ["G", "P", "GP", "GG"], [2, 4, 3]
output: 21
```

## Approach

Total units plus, per type, the travel time to its **last** house.

## Complexity

- Time: O(total units)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
