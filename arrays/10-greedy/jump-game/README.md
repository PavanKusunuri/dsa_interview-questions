# Jump Game

**Difficulty:** Medium · **Source:** [LeetCode 55](https://leetcode.com/problems/jump-game/)

## Problem

Each value is the farthest you may jump from there. Can you reach the last index?

## Example

```text
input:  [2, 3, 1, 1, 4]
output: true
```

## Approach

Track the **farthest reachable index**; if you ever stand beyond it, you are stuck.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
