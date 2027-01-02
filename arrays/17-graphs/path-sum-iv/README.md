# Path Sum IV

**Difficulty:** Medium · **Source:** [LeetCode 666](https://leetcode.com/problems/path-sum-iv/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A tree of depth under 5 is given as sorted three-digit numbers: depth, position in level, value. Return the total of all root-to-leaf path sums.

## Example

```text
input:  [113, 215, 221]
output: 12
```

## Approach

Key nodes by **(depth, position)**; children are at positions `2p-1` and `2p` on the next level.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
