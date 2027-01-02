# Design Most Recently Used Queue

**Difficulty:** Medium · **Source:** [LeetCode 1756](https://leetcode.com/problems/design-most-recently-used-queue/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A queue holds `1..n`. `fetch(k)` moves the `k`-th element to the end and returns it.

## Example

```text
operations: ["MRUQueue", "fetch", "fetch", "fetch", "fetch"]
arguments:  [[8], [3], [5], [2], [8]]
results:    [null, 3, 6, 2, 2]
```

## Approach

**Blocks of about sqrt(n)**: removing and appending touches one block plus the block list.

## Complexity

- Time: O(sqrt n) per fetch
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
