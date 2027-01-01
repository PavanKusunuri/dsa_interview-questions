# Smallest Zero-Free Number with Divisible Digit Product

**Difficulty:** Hard · **Source:** [LeetCode 3348](https://leetcode.com/problems/smallest-divisible-digit-product-ii/)

## Problem

Find the smallest number at least `num`, without zeros, whose digit product is divisible by `t`.

## Example

```text
input:  "1234", 256
output: "1488"
```

## Approach

`t` may only have the primes 2, 3, 5, 7. The fewest digits covering a remaining need is easy to compute. Keep the **longest prefix** of `num` possible, raise the next digit, and fill the rest greedily with the smallest digits that still suffice.

## Complexity

- Time: O(9 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
