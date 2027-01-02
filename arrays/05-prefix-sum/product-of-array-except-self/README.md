# Product of Array Except Self

**Difficulty:** Medium · **Source:** [LeetCode 238](https://leetcode.com/problems/product-of-array-except-self/)

## Problem

For each index, return the product of all the other elements, without division.

## Example

```text
input:  [1, 2, 3, 4]
output: [24, 12, 8, 6]
```

## Approach

The answer is (product of everything to the **left**) times (product of everything to the **right**). Fill lefts first, then sweep back multiplying rights.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
