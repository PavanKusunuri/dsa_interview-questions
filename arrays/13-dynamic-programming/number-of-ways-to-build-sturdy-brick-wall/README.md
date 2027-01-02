# Number of Ways to Build Sturdy Brick Wall

**Difficulty:** Medium · **Source:** [LeetCode 2184](https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Build a wall of given height and width from bricks of the given widths so that joints in adjacent rows never line up. Count the ways modulo `10^9 + 7`.

## Example

```text
input:  2, 3, [1, 2]
output: 2
```

## Approach

List every row as a **bitmask of joint positions**; rows may stack when the masks do not overlap.

## Complexity

- Time: O(h R^2)
- Space: O(R^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
