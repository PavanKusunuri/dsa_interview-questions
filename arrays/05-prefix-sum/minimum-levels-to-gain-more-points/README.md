# Minimum Levels to Gain More Points

**Difficulty:** Medium · **Source:** [LeetCode 3096](https://leetcode.com/problems/minimum-levels-to-gain-more-points/)

## Problem

Fewest levels the first player must play to outscore the second.

## Example

```text
input:  [1, 0, 1, 0]
output: 1
```

## Approach

**Compare the prefix score** with the remainder at every split.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
