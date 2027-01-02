# Moving Average from Data Stream

**Difficulty:** Easy · **Source:** [LeetCode 346](https://leetcode.com/problems/moving-average-from-data-stream/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design a stream that returns the average of the last `size` values.

## Example

```text
operations: ["MovingAverage", "next", "next", "next", "next"]
arguments:  [[3], [1], [10], [3], [5]]
results:    [null, 1.0, 5.5, 4.666666667, 6.0]
```

## Approach

A **queue plus a running sum**.

## Complexity

- Time: O(1) per call
- Space: O(size)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
