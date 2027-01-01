# Decode Ways

**Difficulty:** Medium · **Source:** [LeetCode 91](https://leetcode.com/problems/decode-ways/)

## Problem

With `A=1` to `Z=26`, count the ways to decode a digit string.

## Example

```text
input:  "12"
output: 2
```

## Approach

Like climbing stairs with conditions: a position can be reached by one digit (`1`-`9`) or two digits (`10`-`26`). Keep the last two counts.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
