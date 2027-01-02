# Online Election

**Difficulty:** Medium · **Source:** [LeetCode 911](https://leetcode.com/problems/online-election/)

## Problem

Who is leading an election at a given time?

## Example

```text
operations: ["TopVotedCandidate", "q", "q", "q", "q", "q", "q"]
arguments:  [[[0, 1, 1, 0, 0, 1, 0], [0, 5, 10, 15, 20, 25, 30]], [3], [12], [25], [15], [24], [8]]
results:    [null, 0, 1, 1, 0, 0, 1]
```

## Approach

**Precompute the leader after each vote**, then binary search the time.

## Complexity

- Time: O(n) setup, O(log n) per query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
