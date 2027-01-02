# Daily Temperatures

**Difficulty:** Medium · **Source:** [LeetCode 739](https://leetcode.com/problems/daily-temperatures/)

## Problem

For each day, how many days until a warmer one? 0 if never.

## Example

```text
input:  [73, 74, 75, 71, 69, 72, 76, 73]
output: [1, 1, 4, 2, 1, 1, 0, 0]
```

## Approach

Keep a stack of days **still waiting**; a warmer day resolves all colder ones on top.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
