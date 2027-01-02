# Substrings without abc in a Row

**Difficulty:** Medium · **Source:** [LeetCode 4102](https://leetcode.com/problems/count-valid-substrings-i/)

## Problem

Count substrings of an `abc` string that do not contain `abc` as a block.

## Example

```text
input:  "abac"
output: 10
```

## Approach

For each right end, the start must come **after** the start of the latest `abc` block seen so far.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
