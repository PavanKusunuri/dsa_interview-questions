# Time to Cross a Bridge

**Difficulty:** Hard · **Source:** [LeetCode 2532](https://leetcode.com/problems/time-to-cross-a-bridge/)

## Problem

Time for workers sharing one bridge to move all boxes.

## Example

```text
input:  1, 3, [[1, 1, 2, 1], [1, 1, 3, 1], [1, 1, 4, 1]]
output: 6
```

## Approach

**Event simulation** with heaps for the workers waiting on each bank and for those busy picking or putting.

## Complexity

- Time: O((n + k) log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
