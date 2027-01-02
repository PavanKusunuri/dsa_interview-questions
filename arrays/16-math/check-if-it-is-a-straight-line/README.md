# Check If It Is a Straight Line

**Difficulty:** Easy · **Source:** [LeetCode 1232](https://leetcode.com/problems/check-if-it-is-a-straight-line/)

## Problem

Do all the points lie on one line?

## Example

```text
input:  [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]
output: true
```

## Approach

Every point must give a **zero cross product** with the first two.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
