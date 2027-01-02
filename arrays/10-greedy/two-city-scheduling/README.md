# Two City Scheduling

**Difficulty:** Medium · **Source:** [LeetCode 1029](https://leetcode.com/problems/two-city-scheduling/)

## Problem

Send exactly half the people to each of two cities at the lowest cost.

## Example

```text
input:  [[10, 20], [30, 200], [400, 50], [30, 20]]
output: 110
```

## Approach

Sort by **how much cheaper city A is** than B; the first half goes to A.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
