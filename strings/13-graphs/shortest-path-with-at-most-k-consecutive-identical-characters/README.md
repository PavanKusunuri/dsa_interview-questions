# Shortest Path with Limited Letter Runs

**Difficulty:** Medium · **Source:** [LeetCode 3970](https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/)

## Problem

Find the cheapest walk from node 0 to node `n-1` in a directed graph such that the node letters never repeat more than `k` times in a row.

## Example

```text
input:  3, [[0, 1, 1], [1, 2, 1], [0, 2, 3]], "aab", 1
output: 3
```

## Approach

**Dijkstra** over states `(node, current run length)`. States come out in order of distance, so a later visit to a node is only worth expanding if its run is **shorter** than every earlier one.

## Complexity

- Time: O(k (n + m) log(k (n + m)))
- Space: O(k m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
