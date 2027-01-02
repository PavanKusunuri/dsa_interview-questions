# Delete Nodes And Return Forest

**Difficulty:** Medium · **Source:** [LeetCode 1110](https://leetcode.com/problems/delete-nodes-and-return-forest/)

## Problem

Delete the listed values from a tree and return the roots of the remaining forest.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7], [3, 5]
output: [[1, 2, null, 4], [6], [7]]
```

## Approach

**Post-order DFS** that returns `null` for a deleted node and records its surviving children as new roots.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
