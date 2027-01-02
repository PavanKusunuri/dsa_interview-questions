# Find Products of Elements of Big Array

**Difficulty:** Hard · **Source:** [LeetCode 3145](https://leetcode.com/problems/find-products-of-elements-of-big-array/)

## Problem

Product of a range of the concatenated power-of-two decompositions of 1, 2, 3, ...

## Example

```text
input:  [[1, 3, 7]]
output: [4]
```

## Approach

Only the **sum of exponents** matters; compute it for any prefix by fixing the number bit by bit.

## Complexity

- Time: O(q * 50)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
