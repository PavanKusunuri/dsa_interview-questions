# Count Unhappy Friends

**Difficulty:** Medium · **Source:** [LeetCode 1583](https://leetcode.com/problems/count-unhappy-friends/)

## Problem

Count people who would both prefer someone else to their partner and be preferred back.

## Example

```text
input:  4, [[1, 2, 3], [3, 2, 0], [3, 1, 0], [1, 2, 0]], [[0, 1], [2, 3]]
output: 2
```

## Approach

Build a **rank table** so preferences compare in constant time.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
