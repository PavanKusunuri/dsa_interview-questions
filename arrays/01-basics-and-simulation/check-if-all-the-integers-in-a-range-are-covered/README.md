# Check if All the Integers in a Range Are Covered

**Difficulty:** Easy · **Source:** [LeetCode 1893](https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/)

## Problem

Is every integer in a range covered by some interval?

## Example

```text
input:  [[1, 2], [3, 4], [5, 6]], 2, 5
output: true
```

## Approach

The range is tiny: **check each integer**.

## Complexity

- Time: O((right - left) * n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
