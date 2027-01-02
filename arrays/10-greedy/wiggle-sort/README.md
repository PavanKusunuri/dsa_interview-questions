# Wiggle Sort

**Difficulty:** Medium · **Source:** [LeetCode 280](https://leetcode.com/problems/wiggle-sort/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Reorder `nums` in place so that `nums[0] <= nums[1] >= nums[2] <= nums[3] ...`.

## Example

```text
input:      [3, 5, 2, 1, 6, 4]
after call: [1, 3, 2, 5, 4, 6]   (other answers may also be valid)
```

## Approach

One pass: whenever a neighbouring pair is the **wrong way round, swap it**; that never breaks the earlier pairs.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
