# Minimum Moves to Convert to All O

**Difficulty:** Easy · **Source:** [LeetCode 2027](https://leetcode.com/problems/minimum-moves-to-convert-string/)

## Problem

One move turns any three consecutive characters into `O`. How many moves remove every `X`?

## Example

```text
input:  "XXX"
output: 1
```

## Approach

At the leftmost `X`, cover it and the next two.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
