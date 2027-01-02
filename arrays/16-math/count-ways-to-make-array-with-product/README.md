# Count Ways to Make Array With Product

**Difficulty:** Hard · **Source:** [LeetCode 1735](https://leetcode.com/problems/count-ways-to-make-array-with-product/)

## Problem

Count arrays of length `n` with product `k`.

## Example

```text
input:  [[2, 6], [5, 1], [73, 660]]
output: [4, 1, 50734910]
```

## Approach

Factorise `k`; each prime's exponent `e` is shared among `n` slots in **C(n - 1 + e, e)** ways.

## Complexity

- Time: O(q sqrt(k) + (n + 14) * 14)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
