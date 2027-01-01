# Steps to Convert by Replace, Swap and Reverse

**Difficulty:** Hard · **Source:** [LeetCode 3579](https://leetcode.com/problems/minimum-steps-to-convert-string-with-operations/)

## Problem

Split `word1` into parts; in each you may replace letters, swap pairs and reverse the part once. Convert it to `word2` in the fewest steps.

## Example

```text
input:  "abcdf", "dacbe"
output: 4
```

## Approach

For a fixed part, mismatches of the form `(x, y)` and `(y, x)` pair into one swap; the rest need a replace each. Try it plain and reversed (plus 1), then DP over the split points.

## Complexity

- Time: O(n^3)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
