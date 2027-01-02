# The Number of Weak Characters in the Game

**Difficulty:** Medium · **Source:** [LeetCode 1996](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/)

## Problem

Count characters beaten in both attack and defense by another.

## Example

```text
input:  [[5, 5], [6, 3], [3, 6]]
output: 0
```

## Approach

Sort by **attack descending, defense ascending**; anyone below the best defense seen is weak.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
