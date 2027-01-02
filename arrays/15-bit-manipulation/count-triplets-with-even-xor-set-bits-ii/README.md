# Count Triplets with Even XOR Set Bits II

**Difficulty:** Medium · **Source:** [LeetCode 3215](https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count triples, one from each of three large arrays, whose XOR has an even number of set bits.

## Example

```text
input:  [1], [2], [3]
output: 1
```

## Approach

XOR preserves parity, so **count odd and even elements** per array and combine.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
