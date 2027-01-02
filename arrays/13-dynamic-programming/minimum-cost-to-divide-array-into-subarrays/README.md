# Minimum Cost to Divide Array Into Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 3500](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/)

## Problem

Cheapest division where later subarrays pay an extra `k` per index.

## Example

```text
input:  [3, 1, 4], [4, 6, 6], 1
output: 110
```

## Approach

Charge `k` **once for the whole remaining suffix** when a subarray starts, removing the index from the state.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
