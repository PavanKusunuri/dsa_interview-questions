# Find Minimum Time to Reach Last Room II

**Difficulty:** Medium · **Source:** [LeetCode 3342](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/)

## Problem

Earliest arrival when moves take one and two seconds alternately.

## Example

```text
input:  [[0, 4], [4, 4]]
output: 7
```

## Approach

The move number's parity equals **(row + column) % 2**, so plain Dijkstra still works.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
