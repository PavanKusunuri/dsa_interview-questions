# Lemonade Change

**Difficulty:** Easy · **Source:** [LeetCode 860](https://leetcode.com/problems/lemonade-change/)

## Problem

Can every customer be given change for a 5 lemonade?

## Example

```text
input:  [5, 5, 5, 10, 20]
output: true
```

## Approach

For a 20, prefer giving **a 10 and a 5**, keeping fives for later.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
