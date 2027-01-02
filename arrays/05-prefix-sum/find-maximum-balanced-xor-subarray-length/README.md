# Find Maximum Balanced XOR Subarray Length

**Difficulty:** Medium · **Source:** [LeetCode 3755](https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/)

## Problem

Longest subarray with XOR zero and as many even as odd numbers.

## Example

```text
input:  [3, 1, 3, 2, 0]
output: 4
```

## Approach

Remember the **first position of each (prefix XOR, parity balance)** pair.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
