# Split Array with Equal Sum

**Difficulty:** Hard · **Source:** [LeetCode 548](https://leetcode.com/problems/split-array-with-equal-sum/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Can indices `i < j < k` be removed so that the four remaining non-empty parts have equal sums?

## Example

```text
input:  [1, 2, 1, 2, 1, 2, 1]
output: true
```

## Approach

Fix the **middle index**; collect sums that split the left side evenly, then look for one on the right.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
