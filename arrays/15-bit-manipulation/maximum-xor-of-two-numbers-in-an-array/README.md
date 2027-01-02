# Maximum XOR of Two Numbers in an Array

**Difficulty:** Medium · **Source:** [LeetCode 421](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/)

## Problem

Largest XOR of any two numbers.

## Example

```text
input:  [3, 10, 5, 25, 2, 8]
output: 28
```

## Approach

Build the answer **bit by bit from the top**: a bit is possible if two prefixes XOR to the candidate.

## Complexity

- Time: O(32 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
