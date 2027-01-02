# Find Minimum Time to Reach Last Room I

**Difficulty:** Medium · **Source:** [LeetCode 3341](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/)

## Problem

Earliest arrival at the far corner when rooms open at given times.

## Example

```text
input:  [[0, 4], [4, 4]]
output: 6
```

## Approach

**Dijkstra**: leave at the later of now and the opening time, then add one second.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
