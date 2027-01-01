# Number of Beautiful Partitions

**Difficulty:** Hard · **Source:** [LeetCode 2478](https://leetcode.com/problems/number-of-beautiful-partitions/)

## Problem

Split into `k` parts of length at least `min_length`, each starting with a prime digit and ending with a non-prime one.

## Example

```text
input:  "23542185131", 3, 2
output: 3
```

## Approach

A cut is legal between a non-prime and a prime. `dp[parts][i]` with a **running sum** over legal cut positions far enough back.

## Complexity

- Time: O(n * k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
