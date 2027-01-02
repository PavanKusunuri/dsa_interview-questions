# Minimum Time to Eat All Grains

**Difficulty:** Hard · **Source:** [LeetCode 2604](https://leetcode.com/problems/minimum-time-to-eat-all-grains/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Hens on a line each move one unit per second and eat grains they reach. Return the fewest seconds to eat every grain.

## Example

```text
input:  [3, 6, 7], [2, 4, 7, 9]
output: 2
```

## Approach

**Binary search the time**; sweep hens left to right, each covering as far as it can from the leftmost uneaten grain.

## Complexity

- Time: O((n + m) log range)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
