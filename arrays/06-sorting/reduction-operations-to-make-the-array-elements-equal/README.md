# Reduction Operations to Make the Array Elements Equal

**Difficulty:** Medium · **Source:** [LeetCode 1887](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/)

## Problem

Operations to make all values equal by lowering the largest to the next largest.

## Example

```text
input:  [5, 1, 3]
output: 3
```

## Approach

Sorted, each element needs one step for **every distinct value below it**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
