# Maximum Points After Collecting Coins From All Nodes

**Difficulty:** Hard · **Source:** [LeetCode 2920](https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/)

## Problem

Best points from collecting a tree's coins, paying `k` or halving the subtree.

## Example

```text
input:  [[0, 1], [1, 2], [2, 3]], [10, 10, 3, 3], 5
output: 11
```

## Approach

Coins reach zero after **14 halvings**, so DP over (node, number of halvings above).

## Complexity

- Time: O(14n)
- Space: O(14n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
