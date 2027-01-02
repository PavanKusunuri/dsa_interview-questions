# Make Array Elements Equal to Zero

**Difficulty:** Easy · **Source:** [LeetCode 3354](https://leetcode.com/problems/make-array-elements-equal-to-zero/)

## Problem

Count starting zeros and directions that end with every element zeroed.

## Example

```text
input:  [1, 0, 2, 0, 3]
output: 2
```

## Approach

A zero works in **both directions if the side sums match**, one direction if they differ by one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
