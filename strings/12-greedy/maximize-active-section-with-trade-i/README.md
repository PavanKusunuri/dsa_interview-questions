# Most Active Sections after One Trade I

**Difficulty:** Medium · **Source:** [LeetCode 3499](https://leetcode.com/problems/maximize-active-section-with-trade-i/)

## Problem

Turn a block of `1`s enclosed by `0`s into zeros, then a block of `0`s enclosed by `1`s into ones. Maximise the ones.

## Example

```text
input:  "01"
output: 1
```

## Approach

The net gain is the total length of the **two zero blocks** around the removed ones, so take the best adjacent pair of zero blocks.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
