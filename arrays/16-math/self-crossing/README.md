# Self Crossing

**Difficulty:** Hard · **Source:** [LeetCode 335](https://leetcode.com/problems/self-crossing/)

## Problem

Does a path that turns left after each move ever cross itself?

## Example

```text
input:  [2, 1, 1, 2]
output: true
```

## Approach

A crossing can only involve the **last four to six segments**, giving three cases to test at each step.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
