# Number of Effective Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 3757](https://leetcode.com/problems/number-of-effective-subsequences/)

## Problem

Count subsequences whose removal lowers the OR of the rest.

## Example

```text
input:  [1, 2, 3]
output: 3
```

## Approach

Subtract from `2^n` the subsets that **keep the full OR**, found by inclusion-exclusion over a sum-over-subsets table.

## Complexity

- Time: O(b 2^b + n)
- Space: O(2^b)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
