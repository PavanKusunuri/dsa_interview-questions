# Design Exam Scores Tracker

**Difficulty:** Medium · **Source:** [LeetCode 3709](https://leetcode.com/problems/design-exam-scores-tracker/)

## Problem

Record exam scores and total them over time ranges.

## Example

```text
operations: ["ExamTracker", "record", "total_score", "record", "total_score", "total_score", "total_score", "total_score"]
arguments:  [[], [1, 98], [1, 1], [5, 99], [1, 3], [1, 5], [3, 4], [2, 5]]
results:    [null, null, 98, null, 98, 197, 0, 99]
```

## Approach

Times only increase, so keep **prefix sums** and binary search.

## Complexity

- Time: O(1) record, O(log n) query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
