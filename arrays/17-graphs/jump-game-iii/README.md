# Jump Game III

**Difficulty:** Medium · **Source:** [LeetCode 1306](https://leetcode.com/problems/jump-game-iii/)

## Problem

Can jumps of `arr[i]` left or right reach a zero?

## Example

```text
input:  [4, 2, 3, 0, 3, 1, 2], 5
output: true
```

## Approach

**DFS** over indices, marking visited ones.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
