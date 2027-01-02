# Delayed Count of Equal Elements

**Difficulty:** Medium · **Source:** [LeetCode 3837](https://leetcode.com/problems/delayed-count-of-equal-elements/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each `i`, count the equal elements at indices greater than `i + k`.

## Example

```text
input:  [1, 2, 1, 1], 1
output: [2, 0, 0, 0]
```

## Approach

Scan from the right, adding each element **once it is more than `k` ahead**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
