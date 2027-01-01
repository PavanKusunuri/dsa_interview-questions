# Latest Time from Hidden Digits

**Difficulty:** Easy · **Source:** [LeetCode 1736](https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/)

## Problem

Fill the `?`s in `hh:mm` to get the latest valid time.

## Example

```text
input:  "2?:?0"
output: "23:50"
```

## Approach

Decide each digit from left to right, taking the largest value the other digits allow.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
