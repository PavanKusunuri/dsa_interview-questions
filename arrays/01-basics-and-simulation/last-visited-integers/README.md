# Last Visited Integers

**Difficulty:** Easy · **Source:** [LeetCode 2899](https://leetcode.com/problems/last-visited-integers/)

## Problem

For each run of `-1`, report the latest positive numbers in reverse order.

## Example

```text
input:  [1, 2, -1, -1, -1]
output: [2, 1, -1]
```

## Approach

Keep the positives on a stack and **count consecutive `-1`s**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
