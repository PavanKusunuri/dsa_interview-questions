# Once Twice

**Difficulty:** Medium · **Source:** [LeetCode 3595](https://leetcode.com/problems/once-twice/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One value appears once, another twice and all others three times. Return `[once, twice]` using constant space.

## Example

```text
input:  [2, 2, 3, 2, 5, 5, 5, 7, 7]
output: [3, 7]
```

## Approach

Count bits modulo 3, find a bit that **tells the two apart**, and count again within each half.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
