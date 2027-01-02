# Smallest Missing Genetic Value in Each Subtree

**Difficulty:** Hard · **Source:** [LeetCode 2003](https://leetcode.com/problems/smallest-missing-genetic-value-in-each-subtree/)

## Problem

For each subtree, the smallest positive value missing from it.

## Example

```text
input:  [-1, 0, 0, 2], [1, 2, 3, 4]
output: [5, 1, 1, 1]
```

## Approach

Only ancestors of the node holding value 1 differ from 1. **Walk up that path**, adding subtrees and advancing the answer.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
