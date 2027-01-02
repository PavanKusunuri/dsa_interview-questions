# Number of Great Partitions

**Difficulty:** Hard · **Source:** [LeetCode 2518](https://leetcode.com/problems/number-of-great-partitions/)

## Problem

Count splits into two groups that both reach a sum of at least `k`.

## Example

```text
input:  [1, 2, 3, 4], 4
output: 6
```

## Approach

Count all splits and **subtract those with a small group**, found by a knapsack up to `k - 1`.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
