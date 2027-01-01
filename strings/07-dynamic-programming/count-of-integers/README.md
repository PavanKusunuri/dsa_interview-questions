# Integers with a Digit Sum in Range

**Difficulty:** Hard · **Source:** [LeetCode 2719](https://leetcode.com/problems/count-of-integers/)

## Problem

Count integers in `[num1, num2]` whose digit sum is between `min_sum` and `max_sum`, modulo 1e9+7.

## Example

```text
input:  "1", "12", 1, 8
output: 11
```

## Approach

**Digit DP**: count up to `num2`, subtract up to `num1`, and add back `num1` if it qualifies.

## Complexity

- Time: O(len * max_sum * 10)
- Space: O(len * max_sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
