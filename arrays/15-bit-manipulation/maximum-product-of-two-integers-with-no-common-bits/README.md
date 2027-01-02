# Maximum Product of Two Integers With No Common Bits

**Difficulty:** Medium · **Source:** [LeetCode 3670](https://leetcode.com/problems/maximum-product-of-two-integers-with-no-common-bits/)

## Problem

Largest product of two numbers sharing no set bits.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7]
output: 12
```

## Approach

**Sum-over-subsets**: for each mask keep the largest number contained in it, then pair with the complement.

## Complexity

- Time: O(b 2^b)
- Space: O(2^b)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
