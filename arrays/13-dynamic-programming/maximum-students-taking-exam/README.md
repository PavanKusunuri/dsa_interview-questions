# Maximum Students Taking Exam

**Difficulty:** Hard · **Source:** [LeetCode 1349](https://leetcode.com/problems/maximum-students-taking-exam/)

## Problem

Most students that can sit so nobody sees a neighbour's paper.

## Example

```text
input:  [["#", ".", "#", "#", ".", "#"], [".", "#", "#", "#", "#", "."], ["#", ".", "#", "#", ".", "#"]]
output: 4
```

## Approach

**Bitmask DP by row**: a row mask is valid if it uses only good seats with no two adjacent, and does not clash diagonally with the row above.

## Complexity

- Time: O(m 4^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
