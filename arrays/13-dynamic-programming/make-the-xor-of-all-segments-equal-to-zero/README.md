# Make the XOR of All Segments Equal to Zero

**Difficulty:** Hard · **Source:** [LeetCode 1787](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/)

## Problem

Fewest changes so that every length-`k` segment XORs to zero.

## Example

```text
input:  [1, 2, 0, 3, 0], 1
output: 3
```

## Approach

The array must repeat with period `k`. DP over the `k` residue groups on the **running XOR**.

## Complexity

- Time: O(1024 n)
- Space: O(1024)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
