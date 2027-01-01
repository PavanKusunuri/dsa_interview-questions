# Directions Between Two Tree Nodes

**Difficulty:** Medium · **Source:** [LeetCode 2096](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/)

## Problem

Return the moves (`U`, `L`, `R`) from the start value to the destination value in a binary tree with unique values.

## Example

```text
input:  [5, 1, 2, 3, null, 6, 4], 3, 6
output: "UURL"
```

## Approach

Find the root path to each node as `L`/`R` moves. Drop the common prefix (that ends at the lowest common ancestor), then turn the rest of the start path into `U`s.

The tree is given as a level-order array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
