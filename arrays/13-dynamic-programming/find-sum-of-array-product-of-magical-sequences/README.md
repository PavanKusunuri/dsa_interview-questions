# Find Sum of Array Product of Magical Sequences

**Difficulty:** Hard · **Source:** [LeetCode 3539](https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/)

## Problem

Sum of products over index sequences whose power-of-two sum has `k` set bits.

## Example

```text
input:  5, 5, [1, 10, 100, 10000, 1000000]
output: 991600007
```

## Approach

Decide **how many times each index appears**, carrying the binary addition and counting set bits.

## Complexity

- Time: O(n m^3 k)
- Space: O(n m^2 k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
