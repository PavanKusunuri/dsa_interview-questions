# Ways to Separate Numbers

**Difficulty:** Hard · **Source:** [LeetCode 1977](https://leetcode.com/problems/number-of-ways-to-separate-numbers/)

## Problem

Commas were removed from a non-decreasing list of positive integers. Count the possible lists, modulo 1e9+7.

## Example

```text
input:  "327"
output: 2
```

## Approach

State: the last number's end and length. The previous number may be any shorter one (always smaller), or one of the **same length** if it compares lower or equal. Prefix sums over lengths make each state O(1).

## Complexity

- Time: O(n^2) states
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
