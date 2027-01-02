# Cheapest Way to Connect the Red Nodes

**Difficulty:** Medium · **Source:** [LeetCode 4108](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/)

## Problem

Flipping a node's colour costs the size of its subtree. Make the red nodes of a tree form one connected group (or none).

## Example

```text
input:  3, "RBR", [[0, 1], [1, 2]]
output: 1
```

## Approach

Choose the connected set that stays red. Give each node weight `+size` if red and `-size` if blue. The cost is the total red size minus the **heaviest connected subtree**, a standard tree DP.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
