# Recover the Original Array

**Difficulty:** Hard · **Source:** [LeetCode 2122](https://leetcode.com/problems/recover-the-original-array/)

## Problem

Recover an array from the mixed values `x - k` and `x + k`.

## Example

```text
input:  [2, 10, 6, 4, 8, 12]
output: [3, 7, 11]   (other answers may also be valid)
```

## Approach

The smallest number is a lower value, so **try each partner for it** as `2k` and check the pairing greedily.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
