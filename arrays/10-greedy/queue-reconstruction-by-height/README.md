# Queue Reconstruction by Height

**Difficulty:** Medium · **Source:** [LeetCode 406](https://leetcode.com/problems/queue-reconstruction-by-height/)

## Problem

Rebuild a queue from each person's height and the number of at-least-as-tall people ahead.

## Example

```text
input:  [[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]
output: [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]]
```

## Approach

Place the **tallest first**; each person is then inserted at index `k`.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
