# Do the Ratios Contradict Each Other

**Difficulty:** Hard · **Source:** [LeetCode 2307](https://leetcode.com/problems/check-for-contradictions-in-equations/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each equation says `a / b = value`. Is any equation inconsistent with the others?

## Example

```text
input:  [["a", "b"], ["b", "c"], ["a", "c"]], [3, 0.5, 1.5]
output: false
```

## Approach

**Weighted union-find**: each variable stores its ratio to the root. A pair already joined must agree within a small tolerance.

## Complexity

- Time: O((n + e) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
