# Minimum Operations to Make a Uni-Value Grid

**Difficulty:** Medium · **Source:** [LeetCode 2033](https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/)

## Problem

Fewest steps of size `x` to make all grid values equal.

## Example

```text
input:  [[2, 4], [6, 8]], 2
output: 4
```

## Approach

All values need the **same remainder**; then move everything to the median.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
