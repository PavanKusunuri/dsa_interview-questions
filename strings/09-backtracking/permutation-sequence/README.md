# Permutation Sequence

**Difficulty:** Hard · **Source:** [LeetCode 60](https://leetcode.com/problems/permutation-sequence/)

## Problem

Return the `k`-th permutation (1-based) of the digits `1..n`.

## Example

```text
input:  3, 3
output: "213"
```

## Approach

Each choice of first digit covers `(n-1)!` permutations. So the index of the next digit is `k // (n-1)!`, and you continue with the remainder (the factorial number system). No permutations are generated.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
