# Maximize Subarray GCD Score

**Difficulty:** Hard · **Source:** [LeetCode 3574](https://leetcode.com/problems/maximize-subarray-gcd-score/)

## Problem

Best length times GCD of a subarray after doubling at most `k` elements.

## Example

```text
input:  [2, 4], 1
output: 8
```

## Approach

The GCD doubles when **all elements with the fewest factors of two** can be doubled.

## Complexity

- Time: O(n^2 log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
