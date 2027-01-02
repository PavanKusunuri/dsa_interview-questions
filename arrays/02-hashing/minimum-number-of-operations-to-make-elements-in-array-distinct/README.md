# Minimum Number of Operations to Make Elements in Array Distinct

**Difficulty:** Easy · **Source:** [LeetCode 3396](https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/)

## Problem

Removals of three from the front needed until all elements are distinct.

## Example

```text
input:  [1, 2, 3, 4, 2, 3, 3, 5, 7]
output: 2
```

## Approach

Scan from the back to find the **last position that repeats**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
