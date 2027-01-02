# Smallest Range Covering Elements from K Lists

**Difficulty:** Hard · **Source:** [LeetCode 632](https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/)

## Problem

Smallest range containing at least one number from each sorted list.

## Example

```text
input:  [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]
output: [20, 24]
```

## Approach

Keep one pointer per list in a **min-heap** and track the current maximum; advance the list holding the minimum.

## Complexity

- Time: O(N log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
