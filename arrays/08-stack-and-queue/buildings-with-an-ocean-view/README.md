# Buildings With an Ocean View

**Difficulty:** Medium · **Source:** [LeetCode 1762](https://leetcode.com/problems/buildings-with-an-ocean-view/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return, in increasing order, the indices of buildings with no building to their right at least as tall.

## Example

```text
input:  [4, 2, 3, 1]
output: [0, 2, 3]
```

## Approach

Scan **from the right** keeping the tallest seen.

## Complexity

- Time: O(n)
- Space: O(1) extra

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
