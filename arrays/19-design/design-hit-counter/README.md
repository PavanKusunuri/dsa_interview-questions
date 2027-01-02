# Design Hit Counter

**Difficulty:** Medium · **Source:** [LeetCode 362](https://leetcode.com/problems/design-hit-counter/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count hits received in the past 300 seconds; calls arrive in time order.

## Example

```text
operations: ["HitCounter", "hit", "hit", "hit", "get_hits", "hit", "get_hits", "get_hits"]
arguments:  [[], [1], [2], [3], [4], [300], [300], [301]]
results:    [null, null, null, null, 3, null, 4, 3]
```

## Approach

A **queue of (time, count)**, dropping entries that are too old.

## Complexity

- Time: O(1) amortised
- Space: O(300)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
