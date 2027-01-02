# Kth Smallest Path XOR Sum

**Difficulty:** Hard · **Source:** [LeetCode 3590](https://leetcode.com/problems/kth-smallest-path-xor-sum/)

## Problem

The k-th smallest distinct root-path XOR inside each queried subtree.

## Example

```text
input:  [-1, 0, 0], [1, 1, 1], [[0, 1], [0, 2], [0, 3]]
output: [0, 1, -1]
```

## Approach

Merge **sorted distinct values from small into large** up the tree, answering queries at each node.

## Complexity

- Time: O(n log^2 n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
