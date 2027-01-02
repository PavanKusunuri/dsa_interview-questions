# Lexicographically Largest Power Array

**Difficulty:** Hard · **Source:** [LeetCode 4059](https://leetcode.com/problems/lexicographically-largest-power-array/)

## Problem

Lexicographically largest prefix lengths, bit by bit.

## Example

```text
input:  [7, 5]
output: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 2]
```

## Approach

Keep the order as **interchangeable blocks**, splitting one block each time a bit's prefix ends.

## Complexity

- Time: O(15 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
