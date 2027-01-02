# Button with Longest Push Time

**Difficulty:** Easy · **Source:** [LeetCode 3386](https://leetcode.com/problems/button-with-longest-push-time/)

## Problem

Which button took longest to press?

## Example

```text
input:  [[1, 2], [2, 5], [3, 9], [1, 15]]
output: 1
```

## Approach

Compare the **gaps between consecutive presses**, preferring the smaller index on ties.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
