# Target Sum

**Difficulty:** Medium · **Source:** [LeetCode 494](https://leetcode.com/problems/target-sum/)

## Problem

Count the ways to put `+` or `-` before each number so the total equals `target`.

## Example

```text
input:  [1, 1, 1, 1, 1], 3
output: 5
```

## Approach

Keep a map from **reachable sum to number of ways**, updated one number at a time.

## Complexity

- Time: O(n * sum)
- Space: O(sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
