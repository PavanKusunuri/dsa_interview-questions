# Find XOR Sum of All Pairs Bitwise AND

**Difficulty:** Hard · **Source:** [LeetCode 1835](https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/)

## Problem

XOR of the AND of every pair from two arrays.

## Example

```text
input:  [1, 2, 3], [6, 5]
output: 0
```

## Approach

AND distributes over XOR, so it is **(XOR of the first) AND (XOR of the second)**.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
