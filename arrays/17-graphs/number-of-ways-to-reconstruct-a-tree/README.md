# Number Of Ways To Reconstruct A Tree

**Difficulty:** Hard · **Source:** [LeetCode 1719](https://leetcode.com/problems/number-of-ways-to-reconstruct-a-tree/)

## Problem

From all ancestor-descendant pairs, is there no, one, or more than one matching rooted tree?

## Example

```text
input:  [[1, 2], [2, 3]]
output: 1
```

## Approach

Process nodes by **falling degree**. Each node's parent is its lowest-degree earlier neighbour, whose neighbours must cover the node's. Equal degrees mean the two can swap.

## Complexity

- Time: O(n log n + sum of degrees)
- Space: O(pairs)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
