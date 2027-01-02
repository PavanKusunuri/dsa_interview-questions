# Minimum Health to Beat Game

**Difficulty:** Medium · **Source:** [LeetCode 2214](https://leetcode.com/problems/minimum-health-to-beat-game/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Levels deal `damage[i]`; armor can absorb up to `armor` damage in one level. Return the least starting health to finish.

## Example

```text
input:  [2, 7, 4, 3], 4
output: 13
```

## Approach

Use armor on the **largest hit**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
