# Frog Jump

**Difficulty:** Hard · **Source:** [LeetCode 403](https://leetcode.com/problems/frog-jump/)

## Problem

Can a frog reach the last stone when each jump is the previous length, one less, or one more?

## Example

```text
input:  [0, 1, 3, 5, 6, 8, 12, 17]
output: true
```

## Approach

For every stone keep the **set of jump lengths** that arrive there.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
