# Maximum Number of Weeks for Which You Can Work

**Difficulty:** Medium · **Source:** [LeetCode 1953](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/)

## Problem

Most weeks you can work without doing the same project twice in a row.

## Example

```text
input:  [1, 2, 3]
output: 6
```

## Approach

Only the largest project can be a problem: if it exceeds the rest, you get **`2 * rest + 1`**, else everything.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
