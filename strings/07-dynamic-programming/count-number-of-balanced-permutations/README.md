# Count Balanced Digit Permutations

**Difficulty:** Hard · **Source:** [LeetCode 3343](https://leetcode.com/problems/count-number-of-balanced-permutations/)

## Problem

Count distinct rearrangements of a digit string whose even-index and odd-index sums are equal, modulo 1e9+7.

## Example

```text
input:  "123"
output: 2
```

## Approach

Choose which digits go to even positions: DP over digit values on `(how many chosen, their sum)`, weighting by **inverse factorials** to handle repeats. Multiply by the factorials of both group sizes at the end.

## Complexity

- Time: O(10 * n^2 * S)
- Space: O(n * S)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
