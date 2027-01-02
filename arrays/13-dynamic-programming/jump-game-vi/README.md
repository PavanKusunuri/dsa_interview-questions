# Jump Game VI

**Difficulty:** Medium · **Source:** [LeetCode 1696](https://leetcode.com/problems/jump-game-vi/)

## Problem

Best score jumping forward at most `k` steps to the last index.

## Example

```text
input:  [1, -1, -2, 4, -7, 3], 2
output: 7
```

## Approach

DP where a **monotonic deque** gives the best score within the last `k` positions.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
