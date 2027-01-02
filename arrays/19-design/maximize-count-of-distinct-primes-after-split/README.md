# Maximize Count of Distinct Primes After Split

**Difficulty:** Hard · **Source:** [LeetCode 3569](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/)

## Problem

Best total of distinct primes over both halves of a split, with updates.

## Example

```text
input:  [2, 1, 3, 1, 2], [[1, 2], [3, 3]]
output: [3, 4]
```

## Approach

The answer is all distinct primes plus the **most primes straddling one split**: range add with a max segment tree.

## Complexity

- Time: O((n + q) log n)
- Space: O(n + V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
