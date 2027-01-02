# Minimizing Array After Replacing Pairs With Their Product

**Difficulty:** Medium · **Source:** [LeetCode 2892](https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Replace two adjacent elements by their product if it is at most `k`, any number of times. Return the shortest length.

## Example

```text
input:  [2, 3, 3, 7, 3, 5], 20
output: 3
```

## Approach

Any zero collapses everything; otherwise **merge greedily** from the left.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
