# Alt and Tab Simulation

**Difficulty:** Medium · **Source:** [LeetCode 3237](https://leetcode.com/problems/alt-and-tab-simulation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Windows are listed front to back; each query brings one to the front. Return the final order.

## Example

```text
input:  [1, 2, 3], [3, 3, 2]
output: [2, 3, 1]
```

## Approach

The **latest queries come first** (once each), then the untouched windows in their old order.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
