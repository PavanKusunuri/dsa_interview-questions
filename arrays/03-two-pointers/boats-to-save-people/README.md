# Boats to Save People

**Difficulty:** Medium · **Source:** [LeetCode 881](https://leetcode.com/problems/boats-to-save-people/)

## Problem

Each boat takes at most two people within a weight limit. Fewest boats?

## Example

```text
input:  [1, 2], 3
output: 1
```

## Approach

Sort; the heaviest person takes the **lightest** as partner if they fit, else goes alone.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
