# Sum of Digit Differences of All Pairs

**Difficulty:** Medium · **Source:** [LeetCode 3153](https://leetcode.com/problems/sum-of-digit-differences-of-all-pairs/)

## Problem

Total number of differing digit positions over all pairs.

## Example

```text
input:  [13, 23, 12]
output: 4
```

## Approach

Handle **each position on its own**: pairs minus pairs with equal digits.

## Complexity

- Time: O(n * digits)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
