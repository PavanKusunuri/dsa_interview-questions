# Count Array Pairs Divisible by K

**Difficulty:** Hard · **Source:** [LeetCode 2183](https://leetcode.com/problems/count-array-pairs-divisible-by-k/)

## Problem

Count pairs whose product is divisible by `k`.

## Example

```text
input:  [1, 2, 3, 4, 5], 2
output: 7
```

## Approach

Only **`gcd(x, k)`** matters, and `k` has few divisors.

## Complexity

- Time: O(n (d + log k))
- Space: O(d)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
