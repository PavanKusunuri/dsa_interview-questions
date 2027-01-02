# Best Team With No Conflicts

**Difficulty:** Medium · **Source:** [LeetCode 1626](https://leetcode.com/problems/best-team-with-no-conflicts/)

## Problem

Best team score where no younger player outscores an older one.

## Example

```text
input:  [1, 3, 5, 10, 15], [1, 2, 3, 4, 5]
output: 34
```

## Approach

Sort by **(age, score)**; the team is then a non-decreasing subsequence of scores with maximum sum.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
