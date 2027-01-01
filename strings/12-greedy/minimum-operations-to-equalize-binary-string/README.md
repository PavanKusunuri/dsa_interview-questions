# Flip Exactly K Bits to All Ones

**Difficulty:** Hard · **Source:** [LeetCode 3666](https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/)

## Problem

Each operation flips exactly `k` different positions. Return the fewest operations to get all ones, or -1.

## Example

```text
input:  "110", 1
output: 1
```

## Approach

With `m` operations there are `m * k` flips. Every zero needs an odd number of flips and every one an even number, each at most `m`. Check these **parity and capacity** conditions for increasing `m`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
