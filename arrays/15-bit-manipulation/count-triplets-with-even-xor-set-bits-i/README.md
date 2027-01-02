# Count Triplets with Even XOR Set Bits I

**Difficulty:** Easy · **Source:** [LeetCode 3199](https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-i/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count triples, one from each array, whose XOR has an even number of set bits.

## Example

```text
input:  [1], [2], [3]
output: 1
```

## Approach

Only each number's **bit-count parity** matters; the three parities must sum to even.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
