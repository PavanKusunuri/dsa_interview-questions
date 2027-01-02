# Maximize Distance to Closest Person

**Difficulty:** Medium · **Source:** [LeetCode 849](https://leetcode.com/problems/maximize-distance-to-closest-person/)

## Problem

Choose an empty seat as far as possible from the nearest person.

## Example

```text
input:  [1, 0, 0, 0, 1, 0, 1]
output: 2
```

## Approach

Between two people take **half the gap**; at either end take the whole run of empty seats.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
