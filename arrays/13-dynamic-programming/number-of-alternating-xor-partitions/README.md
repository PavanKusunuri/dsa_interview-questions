# Number of Alternating XOR Partitions

**Difficulty:** Medium · **Source:** [LeetCode 3811](https://leetcode.com/problems/number-of-alternating-xor-partitions/)

## Problem

Count partitions whose block XORs alternate between two targets.

## Example

```text
input:  [2, 3, 1, 4], 1, 5
output: 1
```

## Approach

DP keyed by **prefix XOR and parity** of the number of blocks.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
