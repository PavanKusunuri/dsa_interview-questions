# UTF-8 Validation

**Difficulty:** Medium · **Source:** [LeetCode 393](https://leetcode.com/problems/utf-8-validation/)

## Problem

Is the byte array valid UTF-8?

## Example

```text
input:  [197, 130, 1]
output: true
```

## Approach

Count the **continuation bytes still expected**, set by each leading byte's prefix.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
