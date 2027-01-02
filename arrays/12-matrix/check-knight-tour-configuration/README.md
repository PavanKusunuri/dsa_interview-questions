# Check Knight Tour Configuration

**Difficulty:** Medium · **Source:** [LeetCode 2596](https://leetcode.com/problems/check-knight-tour-configuration/)

## Problem

Is the numbering on the board a legal knight's tour from the top-left corner?

## Example

```text
input:  [[0, 11, 16, 5, 20], [17, 4, 19, 10, 15], [12, 1, 8, 21, 6], [3, 18, 23, 14, 9], [24, 13, 2, 7, 22]]
output: true
```

## Approach

**Record where each step lands** and check that consecutive steps are a knight move apart.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
