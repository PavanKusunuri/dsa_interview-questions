# Max Consecutive Ones II

**Difficulty:** Medium · **Source:** [LeetCode 487](https://leetcode.com/problems/max-consecutive-ones-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the longest run of ones in a binary array if you may flip at most one zero.

## Example

```text
input:  [1, 0, 1, 1, 0]
output: 4
```

## Approach

Keep the start just after the **second most recent zero**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
