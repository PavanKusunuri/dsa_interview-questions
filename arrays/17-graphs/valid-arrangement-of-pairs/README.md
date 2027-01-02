# Valid Arrangement of Pairs

**Difficulty:** Hard · **Source:** [LeetCode 2097](https://leetcode.com/problems/valid-arrangement-of-pairs/)

## Problem

Order pairs so that each one starts where the previous one ends.

## Example

```text
input:  [[5, 1], [4, 5], [11, 9], [9, 4]]
output: [[11, 9], [9, 4], [4, 5], [5, 1]]   (other answers may also be valid)
```

## Approach

This is an **Eulerian path**: start where out-degree exceeds in-degree and use Hierholzer's algorithm.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
