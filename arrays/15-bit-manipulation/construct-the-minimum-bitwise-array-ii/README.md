# Construct the Minimum Bitwise Array II

**Difficulty:** Medium · **Source:** [LeetCode 3315](https://leetcode.com/problems/construct-the-minimum-bitwise-array-ii/)

## Problem

Smallest `a` with `a | (a + 1)` equal to each given prime (large values).

## Example

```text
input:  [2, 3, 5, 7]
output: [-1, 1, 4, 3]
```

## Approach

Let `low` be the lowest zero bit of `p`; the answer is **`p - low / 2`**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
