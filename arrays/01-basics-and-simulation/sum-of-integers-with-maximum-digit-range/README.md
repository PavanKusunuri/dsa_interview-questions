# Sum of Integers with Maximum Digit Range

**Difficulty:** Easy · **Source:** [LeetCode 3982](https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/)

## Problem

Sum of the numbers whose digits span the widest range.

## Example

```text
input:  [5724, 111, 350]
output: 6074
```

## Approach

Compute each **largest minus smallest digit**, then sum the winners.

## Complexity

- Time: O(n log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
