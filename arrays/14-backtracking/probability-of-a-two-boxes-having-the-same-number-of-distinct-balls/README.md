# Probability of a Two Boxes Having The Same Number of Distinct Balls

**Difficulty:** Hard · **Source:** [LeetCode 1467](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/)

## Problem

Probability that two random halves of coloured balls have equally many distinct colours.

## Example

```text
input:  [1, 1]
output: 1.0
```

## Approach

**Backtrack over how many of each colour** go to the first box, weighting each split by binomial coefficients.

## Complexity

- Time: O(7^k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
