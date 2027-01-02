# Most Profitable Path in a Tree

**Difficulty:** Medium · **Source:** [LeetCode 2467](https://leetcode.com/problems/most-profitable-path-in-a-tree/)

## Problem

Best income on a walk to a leaf while another player walks to the root.

## Example

```text
input:  [[0, 1], [1, 2], [1, 3], [3, 4]], 3, [-2, 4, 2, -4, 6]
output: 6
```

## Approach

Record **when Bob reaches each node on his path**, then walk the tree from the root for Alice.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
