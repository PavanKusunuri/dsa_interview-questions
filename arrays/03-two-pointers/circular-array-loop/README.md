# Circular Array Loop

**Difficulty:** Medium · **Source:** [LeetCode 457](https://leetcode.com/problems/circular-array-loop/)

## Problem

Is there a cycle longer than one step that only moves in one direction?

## Example

```text
input:  [2, -1, 1, 2, 2]
output: true
```

## Approach

Walk from each index while the direction matches, marking nodes with the walk's id; **meeting your own mark** is a cycle.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
