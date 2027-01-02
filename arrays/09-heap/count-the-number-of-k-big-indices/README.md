# Count the Number of K-Big Indices

**Difficulty:** Hard · **Source:** [LeetCode 2519](https://leetcode.com/problems/count-the-number-of-k-big-indices/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Index `i` is k-big if at least `k` smaller values come before it and at least `k` after it. Count them.

## Example

```text
input:  [2, 3, 6, 5, 2, 3], 2
output: 2
```

## Approach

Keep a max-heap of the **k smallest seen**; do it from both sides.

## Complexity

- Time: O(n log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
