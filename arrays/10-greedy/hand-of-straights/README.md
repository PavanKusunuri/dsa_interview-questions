# Hand of Straights

**Difficulty:** Medium · **Source:** [LeetCode 846](https://leetcode.com/problems/hand-of-straights/)

## Problem

Can the cards be split into groups of `groupSize` consecutive values?

## Example

```text
input:  [1, 2, 3, 6, 2, 3, 4, 7, 8], 3
output: true
```

## Approach

The **smallest remaining card** must start a group, so consume whole runs from the smallest upward.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
