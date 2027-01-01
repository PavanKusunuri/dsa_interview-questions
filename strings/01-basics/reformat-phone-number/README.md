# Reformat Phone Number

**Difficulty:** Easy · **Source:** [LeetCode 1694](https://leetcode.com/problems/reformat-phone-number/)

## Problem

Keep the digits and group them in threes, ending with groups of 2 or 2+2.

## Example

```text
input:  "1-23-45 6"
output: "123-456"
```

## Approach

Take blocks of 3 while more than 4 digits remain, then handle the tail.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
