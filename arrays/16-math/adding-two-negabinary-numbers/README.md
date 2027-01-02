# Adding Two Negabinary Numbers

**Difficulty:** Medium · **Source:** [LeetCode 1073](https://leetcode.com/problems/adding-two-negabinary-numbers/)

## Problem

Add two numbers written in base -2.

## Example

```text
input:  [1, 1, 1, 1, 1], [1, 0, 1]
output: [1, 0, 0, 0, 0]
```

## Approach

Add from the right with a carry; in base -2 the **carry is negated**.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
