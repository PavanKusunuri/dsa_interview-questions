# Minimum Sideway Jumps

**Difficulty:** Medium · **Source:** [LeetCode 1824](https://leetcode.com/problems/minimum-sideway-jumps/)

## Problem

Fewest side jumps for a frog crossing three lanes with obstacles.

## Example

```text
input:  [0, 1, 2, 3, 0]
output: 2
```

## Approach

DP holding the **cost per lane**; an obstacle blocks its lane, and other lanes can be reached with one jump.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
