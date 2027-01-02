# Number of Unique XOR Triplets II

**Difficulty:** Medium · **Source:** [LeetCode 3514](https://leetcode.com/problems/number-of-unique-xor-triplets-ii/)

## Problem

Distinct XOR values of triplets from any array.

## Example

```text
input:  [1, 3]
output: 2
```

## Approach

Values stay small: build **all pair XORs**, then combine them with each value.

## Complexity

- Time: O(n^2 + nV)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
