# Minimum Score After Removals on a Tree

**Difficulty:** Hard · **Source:** [LeetCode 2322](https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/)

## Problem

Cut two tree edges so the three parts' XOR values are as close as possible.

## Example

```text
input:  [1, 5, 5, 4, 11], [[0, 1], [1, 2], [1, 3], [3, 4]]
output: 9
```

## Approach

Compute **subtree XORs and DFS entry times**; each pair of cuts is then checked in constant time.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
