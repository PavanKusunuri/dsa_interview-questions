# Design Underground System

**Difficulty:** Medium · **Source:** [LeetCode 1396](https://leetcode.com/problems/design-underground-system/)

## Problem

Record check-ins and check-outs and report the average travel time between two stations.

## Example

```text
operations: ["UndergroundSystem", "check_in", "check_out", "check_in", "check_out", "get_average_time"]
arguments:  [[], [1, "A", 3], [1, "B", 8], [2, "A", 10], [2, "B", 20], ["A", "B"]]
results:    [null, null, null, null, null, 7.5]
```

## Approach

Two maps: active trips by rider id, and `(total, count)` per route.

## Complexity

- Time: O(1) per operation
- Space: O(riders + routes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
