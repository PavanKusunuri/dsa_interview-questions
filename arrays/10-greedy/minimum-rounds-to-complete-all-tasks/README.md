# Minimum Rounds to Complete All Tasks

**Difficulty:** Medium · **Source:** [LeetCode 2244](https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/)

## Problem

Fewest rounds when each round clears two or three equal tasks.

## Example

```text
input:  [2, 2, 3, 3, 2, 4, 4, 4, 4, 4]
output: 4
```

## Approach

A count of 1 is impossible; any other count `c` needs **`ceil(c / 3)`** rounds.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
