# Course Schedule III

**Difficulty:** Hard · **Source:** [LeetCode 630](https://leetcode.com/problems/course-schedule-iii/)

## Problem

Most courses that can each be finished by their deadline, taken one at a time.

## Example

```text
input:  [[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]
output: 3
```

## Approach

Take courses by deadline; if the total time overshoots, **drop the longest taken so far** using a max-heap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
