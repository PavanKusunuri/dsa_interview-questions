# Network Recovery Pathways

**Difficulty:** Hard · **Source:** [LeetCode 3620](https://leetcode.com/problems/network-recovery-pathways/)

## Problem

Best bottleneck edge cost on a path within a total budget, skipping offline nodes.

## Example

```text
input:  [[0, 1, 5], [1, 3, 10], [0, 2, 3], [2, 3, 4]], [true, true, true, true], 10
output: 3
```

## Approach

**Binary search the bottleneck**, then a shortest path over the DAG in topological order.

## Complexity

- Time: O((n + m) log C)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
