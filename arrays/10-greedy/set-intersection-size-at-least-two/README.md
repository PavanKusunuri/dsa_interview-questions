# Set Intersection Size At Least Two

**Difficulty:** Hard · **Source:** [LeetCode 757](https://leetcode.com/problems/set-intersection-size-at-least-two/)

## Problem

Smallest set of integers containing at least two from every interval.

## Example

```text
input:  [[1, 3], [3, 7], [8, 9]]
output: 5
```

## Approach

Sort by end (larger start first on ties). Keep the **two largest chosen**, adding from the current interval's right end as needed.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
