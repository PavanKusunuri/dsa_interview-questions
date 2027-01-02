# Minimum Cost to Merge Stones

**Difficulty:** Hard · **Source:** [LeetCode 1000](https://leetcode.com/problems/minimum-cost-to-merge-stones/)

## Problem

Minimum cost to merge all piles, `k` adjacent piles at a time.

## Example

```text
input:  [3, 2, 4, 1], 2
output: 20
```

## Approach

Interval DP: split at steps of `k - 1`, and add the interval's sum when it can **collapse into one pile**.

## Complexity

- Time: O(n^3 / k)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
