# Rotating the Box

**Difficulty:** Medium · **Source:** [LeetCode 1861](https://leetcode.com/problems/rotating-the-box/)

## Problem

Rotate a box clockwise and let the stones fall.

## Example

```text
input:  [["#", ".", "#"]]
output: [["."], ["#"], ["#"]]
```

## Approach

First let stones slide **right within each row** (that is down after rotating), then rotate.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
