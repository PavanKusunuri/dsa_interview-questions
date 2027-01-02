# Number of Smooth Descent Periods of a Stock

**Difficulty:** Medium · **Source:** [LeetCode 2110](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/)

## Problem

Count runs where each price is exactly one below the previous.

## Example

```text
input:  [3, 2, 1, 4]
output: 7
```

## Approach

Each day adds **as many periods as the current run length**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
