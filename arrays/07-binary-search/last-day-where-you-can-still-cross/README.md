# Last Day Where You Can Still Cross

**Difficulty:** Hard · **Source:** [LeetCode 1970](https://leetcode.com/problems/last-day-where-you-can-still-cross/)

## Problem

Last day on which you can still walk from the top row to the bottom.

## Example

```text
input:  2, 2, [[1, 1], [2, 1], [1, 2], [2, 2]]
output: 2
```

## Approach

Flooding only removes paths, so **binary search the day** and check with a BFS.

## Complexity

- Time: O(rc log(rc))
- Space: O(rc)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
