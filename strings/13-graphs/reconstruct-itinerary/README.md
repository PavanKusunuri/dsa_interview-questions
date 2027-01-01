# Reconstruct Itinerary

**Difficulty:** Hard · **Source:** [LeetCode 332](https://leetcode.com/problems/reconstruct-itinerary/)

## Problem

Use every ticket exactly once starting from `JFK`, choosing the lexically smallest route.

## Example

```text
input:  [["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]
output: ["JFK", "MUC", "LHR", "SFO", "SJC"]
```

## Approach

An **Eulerian path** (Hierholzer's algorithm): follow the smallest unused edge until stuck, then record the airport and back up. The route is the reverse of the recording order.

## Complexity

- Time: O(E log E)
- Space: O(E)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
