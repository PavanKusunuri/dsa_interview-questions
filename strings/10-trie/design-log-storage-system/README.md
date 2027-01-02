# Log Lookup by Time Range

**Difficulty:** Medium · **Source:** [LeetCode 635](https://leetcode.com/problems/design-log-storage-system/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Store logs with `YYYY:MM:DD:HH:MM:SS` timestamps and fetch the ids in a range, compared only down to a chosen unit.

## Example

```text
operations: ["LogSystem", "put", "put", "put", "retrieve", "retrieve"]
arguments:  [[], [1, "2017:01:01:23:59:59"], [2, "2017:01:01:22:59:59"], [3, "2016:01:01:00:00:00"], ["2016:01:01:01:01:01", "2017:01:01:23:00:00", "Year"], ["2016:01:01...
results:    [null, null, null, null, [1, 2, 3], [1, 2]]
```

## Approach

Fixed-width timestamps **compare as text**, so cut all three to the length of the unit and compare.

## Complexity

- Time: O(n) per query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
