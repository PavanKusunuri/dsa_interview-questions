# Sort the Students by Their Kth Score

**Difficulty:** Medium · **Source:** [LeetCode 2545](https://leetcode.com/problems/sort-the-students-by-their-kth-score/)

## Problem

Order students by their score in one exam, highest first.

## Example

```text
input:  [[10, 6, 9, 1], [7, 5, 11, 2], [4, 8, 3, 15]], 2
output: [[7, 5, 11, 2], [10, 6, 9, 1], [4, 8, 3, 15]]
```

## Approach

**Sort the rows** by column `k`.

## Complexity

- Time: O(m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
