# Next Greater Element II

**Difficulty:** Medium · **Source:** [LeetCode 503](https://leetcode.com/problems/next-greater-element-ii/)

## Problem

Next greater value for every element of a circular array.

## Example

```text
input:  [1, 2, 1]
output: [2, -1, 2]
```

## Approach

Run a decreasing stack of indices over the array **twice**, so wrapped elements are found.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
