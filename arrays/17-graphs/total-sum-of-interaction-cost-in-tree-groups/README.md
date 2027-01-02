# Total Sum of Interaction Cost in Tree Groups

**Difficulty:** Hard · **Source:** [LeetCode 3786](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/)

## Problem

Sum of tree distances over all pairs in the same group.

## Example

```text
input:  3, [[0, 1], [1, 2]], [1, 1, 1]
output: 4
```

## Approach

Each edge counts **pairs split by it**, one pass per group.

## Complexity

- Time: O(20n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
