# 24 Game

**Difficulty:** Hard · **Source:** [LeetCode 679](https://leetcode.com/problems/24-game/)

## Problem

Can four cards be combined with `+ - * /` and brackets to make 24?

## Example

```text
input:  [4, 1, 8, 7]
output: true
```

## Approach

**Repeatedly replace two numbers** by any result of an operation on them, until one number remains.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
