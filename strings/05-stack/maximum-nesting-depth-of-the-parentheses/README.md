# Maximum Nesting Depth

**Difficulty:** Easy · **Source:** [LeetCode 1614](https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/)

## Problem

Return the deepest bracket nesting in a valid expression.

## Example

```text
input:  "(1+(2*3)+((8)/4))+1"
output: 3
```

## Approach

Keep a running depth and record its maximum; no stack needed.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
