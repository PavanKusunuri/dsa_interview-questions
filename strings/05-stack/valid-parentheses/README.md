# Valid Parentheses

**Difficulty:** Easy · **Source:** [LeetCode 20](https://leetcode.com/problems/valid-parentheses/)

## Problem

Check that every bracket in `()[]{}` is closed by the same type in the right order.

## Example

```text
input:  "()[]{}"
output: true
```

## Approach

Push opening brackets. A closing bracket must match the top of the stack. At the end the stack must be empty.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
