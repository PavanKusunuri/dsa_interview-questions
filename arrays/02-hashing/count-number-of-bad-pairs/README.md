# Count Number of Bad Pairs

**Difficulty:** Medium · **Source:** [LeetCode 2364](https://leetcode.com/problems/count-number-of-bad-pairs/)

## Problem

Count pairs whose index gap differs from their value gap.

## Example

```text
input:  [4, 1, 3, 3]
output: 5
```

## Approach

Good pairs share **`nums[i] - i`**; subtract them from all pairs.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
