# Count Number of Pairs With Absolute Difference K

**Difficulty:** Easy · **Source:** [LeetCode 2006](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/)

## Problem

Count pairs whose difference is exactly `k`.

## Example

```text
input:  [1, 2, 2, 1], 1
output: 4
```

## Approach

For each number look up **`x - k` and `x + k`** among earlier ones.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
