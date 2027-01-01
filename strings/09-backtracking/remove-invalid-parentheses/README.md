# Remove Invalid Parentheses

**Difficulty:** Hard · **Source:** [LeetCode 301](https://leetcode.com/problems/remove-invalid-parentheses/)

## Problem

Remove the **minimum** number of brackets to make the string valid; return all distinct results.

## Example

```text
input:  "()())()"
output: ["(())()", "()()()"]
```

## Approach

**BFS by number of removals.** Level 0 is the original string; each next level removes one bracket. The first level containing any valid string gives every answer.

## Complexity

- Time: O(n * 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
