# Find All Duplicates in an Array

**Difficulty:** Medium · **Source:** [LeetCode 442](https://leetcode.com/problems/find-all-duplicates-in-an-array/)

## Problem

Values are in `1..n` and appear once or twice. List those appearing twice, in constant extra space.

## Example

```text
input:  [4, 3, 2, 7, 8, 2, 3, 1]
output: [2, 3]
```

## Approach

Negate the slot each value points to. Finding it **already negative** means the value was seen before.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
