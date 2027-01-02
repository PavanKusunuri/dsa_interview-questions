# Minimum Cost Tree From Leaf Values

**Difficulty:** Medium · **Source:** [LeetCode 1130](https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/)

## Problem

Build a tree over the leaves in order, each inner node costing the product of its sides' maxima. Minimise.

## Example

```text
input:  [6, 2, 4]
output: 32
```

## Approach

Each small leaf should be merged with its **smaller neighbouring maximum**: a decreasing stack does exactly that.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
