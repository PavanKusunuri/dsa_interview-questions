# Number of Divisible Triplet Sums

**Difficulty:** Medium · **Source:** [LeetCode 2964](https://leetcode.com/problems/number-of-divisible-triplet-sums/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count triples `i < j < k` whose sum is divisible by `d`.

## Example

```text
input:  [3, 3, 4, 7, 8], 5
output: 3
```

## Approach

Fix the middle element and look up the **needed remainder** among earlier elements.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
