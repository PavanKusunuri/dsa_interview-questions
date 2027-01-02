# Count Pairs That Form a Complete Day II

**Difficulty:** Medium · **Source:** [LeetCode 3185](https://leetcode.com/problems/count-pairs-that-form-a-complete-day-ii/)

## Problem

Pairs of hours adding to a multiple of 24 (large input).

## Example

```text
input:  [12, 12, 30, 24, 24]
output: 2
```

## Approach

Tally remainders, then **combine complementary classes**.

## Complexity

- Time: O(n)
- Space: O(24)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
