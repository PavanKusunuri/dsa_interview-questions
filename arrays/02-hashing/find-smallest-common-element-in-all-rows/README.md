# Find Smallest Common Element in All Rows

**Difficulty:** Medium · **Source:** [LeetCode 1198](https://leetcode.com/problems/find-smallest-common-element-in-all-rows/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Every row is strictly increasing. Return the smallest value present in all rows, or `-1`.

## Example

```text
input:  [[1, 2, 3, 4, 5], [2, 4, 5, 8, 10], [3, 5, 7, 9, 11], [1, 3, 5, 7, 9]]
output: 5
```

## Approach

**Count** occurrences; walking the first row in order finds the smallest.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
