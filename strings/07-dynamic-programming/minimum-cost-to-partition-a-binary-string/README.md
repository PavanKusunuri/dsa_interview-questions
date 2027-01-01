# Cheapest Recursive Binary Split

**Difficulty:** Hard · **Source:** [LeetCode 3864](https://leetcode.com/problems/minimum-cost-to-partition-a-binary-string/)

## Problem

A piece of length `L` with `X` ones costs `flat_cost` if `X = 0`, else `L * X * enc_cost`. Even pieces may be halved recursively.

## Example

```text
input:  "1010", 2, 1
output: 6
```

## Approach

**Divide and conquer:** each piece takes the cheaper of keeping it or the sum of its halves.

## Complexity

- Time: O(n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
