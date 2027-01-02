# Find Xor-Beauty of Array

**Difficulty:** Medium · **Source:** [LeetCode 2527](https://leetcode.com/problems/find-xor-beauty-of-array/)

## Problem

XOR over all triples of `(a | b) & c`.

## Example

```text
input:  [1, 4]
output: 5
```

## Approach

All terms cancel except the triples with equal indices, leaving the **XOR of the array**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
