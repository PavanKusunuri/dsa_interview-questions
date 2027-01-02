# Intersection of Three Sorted Arrays

**Difficulty:** Easy · **Source:** [LeetCode 1213](https://leetcode.com/problems/intersection-of-three-sorted-arrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the values present in all three strictly increasing arrays.

## Example

```text
input:  [1, 2, 3, 4, 5], [1, 2, 5, 7, 9], [1, 3, 4, 5, 8]
output: [1, 5]
```

## Approach

**Three pointers**, or simply a set intersection kept in order.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
