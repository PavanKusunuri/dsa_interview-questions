# Divide Intervals Into Minimum Number of Groups

**Difficulty:** Medium · **Source:** [LeetCode 2406](https://leetcode.com/problems/divide-intervals-into-minimum-number-of-groups/)

## Problem

Fewest groups so that no two inclusive intervals in a group overlap.

## Example

```text
input:  [[5, 10], [6, 8], [1, 5], [2, 3], [1, 10]]
output: 3
```

## Approach

The answer is the **maximum number covering one point**: sweep sorted starts and ends.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
