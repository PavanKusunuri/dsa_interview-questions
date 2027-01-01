# Count Powerful Integers

**Difficulty:** Hard · **Source:** [LeetCode 2999](https://leetcode.com/problems/count-the-number-of-powerful-integers/)

## Problem

Count integers in `[start, finish]` that end with `s` and use no digit above `limit`.

## Example

```text
input:  1, 6000, 4, "124"
output: 5
```

## Approach

Count those at most `x` by walking the free prefix digit by digit, then subtract two such counts.

## Complexity

- Time: O(len)
- Space: O(len)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
