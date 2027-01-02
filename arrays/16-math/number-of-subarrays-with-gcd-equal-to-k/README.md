# Number of Subarrays With GCD Equal to K

**Difficulty:** Medium · **Source:** [LeetCode 2447](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/)

## Problem

Count subarrays whose greatest common divisor is `k`.

## Example

```text
input:  [9, 3, 1, 2, 6, 3], 3
output: 4
```

## Approach

Extend from each start, stopping once the gcd is **no longer a multiple of `k`**.

## Complexity

- Time: O(n^2 log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
