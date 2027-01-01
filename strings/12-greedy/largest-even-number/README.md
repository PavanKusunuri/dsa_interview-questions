# Largest Even Number from 1s and 2s

**Difficulty:** Easy · **Source:** [LeetCode 3798](https://leetcode.com/problems/largest-even-number/)

## Problem

Delete digits from a string of `1`s and `2`s to get the largest even number.

## Example

```text
input:  "1112"
output: "1112"
```

## Approach

It must end in `2`; keep everything up to the **last** `2`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
