# Minimum Increment to Make Array Unique

**Difficulty:** Medium · **Source:** [LeetCode 945](https://leetcode.com/problems/minimum-increment-to-make-array-unique/)

## Problem

Fewest increments to make every value unique.

## Example

```text
input:  [1, 2, 2]
output: 1
```

## Approach

Sort; each value must be at least **one more than the previous** final value.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
