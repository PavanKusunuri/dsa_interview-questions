# Largest String with a Repeat Limit

**Difficulty:** Medium · **Source:** [LeetCode 2182](https://leetcode.com/problems/construct-string-with-repeat-limit/)

## Problem

Use the letters to build the largest string with no letter repeated more than `repeat_limit` times in a row.

## Example

```text
input:  "cczazcc", 3
output: "zzcccac"
```

## Approach

Take the largest letter up to the limit; if more of it remains, insert **one** next-largest letter as a separator.

## Complexity

- Time: O(n + 26)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
