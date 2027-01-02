# K Empty Slots

**Difficulty:** Hard · **Source:** [LeetCode 683](https://leetcode.com/problems/k-empty-slots/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Bulb `bulbs[i]` turns on at day `i + 1`. Return the first day with two lit bulbs that have exactly `k` unlit bulbs between them, or `-1`.

## Example

```text
input:  [1, 3, 2], 1
output: 2
```

## Approach

With the day each position lights, slide a window whose **interior must light later than both ends**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
