# Minimum Bitwise OR From Grid

**Difficulty:** Medium · **Source:** [LeetCode 3858](https://leetcode.com/problems/minimum-bitwise-or-from-grid/)

## Problem

Smallest OR from choosing one number in every row.

## Example

```text
input:  [[1, 5], [2, 4]]
output: 3
```

## Approach

Try to **drop each bit from the top**, checking every row still has a usable number.

## Complexity

- Time: O(17mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
