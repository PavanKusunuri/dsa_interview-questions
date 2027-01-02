# Count Non Decreasing Arrays With Given Digit Sums

**Difficulty:** Hard · **Source:** [LeetCode 3883](https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/)

## Problem

Count non-decreasing arrays with the given digit sums.

## Example

```text
input:  [25, 1]
output: 6
```

## Approach

DP over values with the required digit sum, using **prefix sums** of the previous layer.

## Complexity

- Time: O(n * 5001)
- Space: O(5001)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
