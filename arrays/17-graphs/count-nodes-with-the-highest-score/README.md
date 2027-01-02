# Count Nodes With the Highest Score

**Difficulty:** Medium · **Source:** [LeetCode 2049](https://leetcode.com/problems/count-nodes-with-the-highest-score/)

## Problem

Count the nodes whose removal gives the largest product of part sizes.

## Example

```text
input:  [-1, 2, 0, 2, 0]
output: 3
```

## Approach

Compute **subtree sizes**; a node's parts are its children's subtrees and everything above it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
