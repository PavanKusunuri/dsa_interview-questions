# Sort Array By Parity II

**Difficulty:** Easy · **Source:** [LeetCode 922](https://leetcode.com/problems/sort-array-by-parity-ii/)

## Problem

Rearrange so even values sit at even indices and odd values at odd indices.

## Example

```text
input:  [4, 2, 5, 7]
output: [4, 5, 2, 7]
```

## Approach

One pointer walks even slots, another odd slots; **swap** when the even slot holds an odd value.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
