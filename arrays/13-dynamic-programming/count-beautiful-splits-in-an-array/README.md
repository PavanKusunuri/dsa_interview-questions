# Count Beautiful Splits in an Array

**Difficulty:** Medium · **Source:** [LeetCode 3388](https://leetcode.com/problems/count-beautiful-splits-in-an-array/)

## Problem

Count three-way splits where the first part starts the second, or the second starts the third.

## Example

```text
input:  [1, 1, 2, 1]
output: 2
```

## Approach

**Z-function** from the start and from each second cut answers both prefix tests.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
