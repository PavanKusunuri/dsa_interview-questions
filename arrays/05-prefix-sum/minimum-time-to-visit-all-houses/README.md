# Minimum Time to Visit All Houses

**Difficulty:** Medium · **Source:** [LeetCode 3540](https://leetcode.com/problems/minimum-time-to-visit-all-houses/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Houses form a circle with separate forward and backward distances. Starting at house 0, visit the queried houses in order and return the shortest total time.

## Example

```text
input:  [1, 4, 4], [4, 1, 2], [1, 2, 0, 2]
output: 12
```

## Approach

**Prefix sums** in each direction give both ways round for every hop.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
