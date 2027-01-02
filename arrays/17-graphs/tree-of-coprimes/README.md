# Tree of Coprimes

**Difficulty:** Hard · **Source:** [LeetCode 1766](https://leetcode.com/problems/tree-of-coprimes/)

## Problem

For each tree node, its closest ancestor with a coprime value.

## Example

```text
input:  [2, 3, 3, 2], [[0, 1], [1, 2], [1, 3]]
output: [-1, 0, 0, 1]
```

## Approach

Values are at most 50: DFS keeping, **for each value, a stack** of ancestors holding it.

## Complexity

- Time: O(50 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
