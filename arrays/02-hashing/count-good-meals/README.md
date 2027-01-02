# Count Good Meals

**Difficulty:** Medium · **Source:** [LeetCode 1711](https://leetcode.com/problems/count-good-meals/)

## Problem

Count pairs whose sum is a power of two.

## Example

```text
input:  [1, 3, 5, 7, 9]
output: 4
```

## Approach

For each value try all **22 powers of two** against those already seen.

## Complexity

- Time: O(22 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
