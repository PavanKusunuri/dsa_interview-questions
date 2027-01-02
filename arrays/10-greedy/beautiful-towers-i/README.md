# Beautiful Towers I

**Difficulty:** Medium · **Source:** [LeetCode 2865](https://leetcode.com/problems/beautiful-towers-i/)

## Problem

Largest mountain-shaped total obtainable by removing bricks.

## Example

```text
input:  [5, 3, 4, 1, 1]
output: 13
```

## Approach

Try **every peak**, walking outwards with a running minimum.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
