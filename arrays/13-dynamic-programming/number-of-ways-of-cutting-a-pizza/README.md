# Number of Ways of Cutting a Pizza

**Difficulty:** Hard · **Source:** [LeetCode 1444](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/)

## Problem

Count ways to cut a pizza into `k` pieces that each have an apple.

## Example

```text
input:  ["A..", "AAA", "..."], 3
output: 3
```

## Approach

**Suffix apple counts** tell whether a cut-off strip has an apple; DP over the remaining bottom-right rectangle.

## Complexity

- Time: O(k mn(m + n))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
