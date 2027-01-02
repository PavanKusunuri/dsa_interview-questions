# Maximum Genetic Difference Query

**Difficulty:** Hard · **Source:** [LeetCode 1938](https://leetcode.com/problems/maximum-genetic-difference-query/)

## Problem

Largest XOR of a value with any node on the path from a node to the root.

## Example

```text
input:  [-1, 0, 1, 1], [[0, 2], [3, 2], [2, 5]]
output: [2, 3, 7]
```

## Approach

DFS the tree, keeping a **counted bit trie of the current path**, and answer queries as their node is visited.

## Complexity

- Time: O(18 (n + q))
- Space: O(n + q + 2^19)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
