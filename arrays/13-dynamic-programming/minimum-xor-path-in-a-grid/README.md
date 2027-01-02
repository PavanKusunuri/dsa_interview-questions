# Minimum XOR Path in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 3882](https://leetcode.com/problems/minimum-xor-path-in-a-grid/)

## Problem

Smallest XOR along a right/down grid path.

## Example

```text
input:  [[1, 2], [3, 4]]
output: 6
```

## Approach

Keep the **set of reachable XOR values** per cell.

## Complexity

- Time: O(mn * 1024)
- Space: O(n * 1024)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
