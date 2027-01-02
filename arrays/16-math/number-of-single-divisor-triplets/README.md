# Number of Single Divisor Triplets

**Difficulty:** Medium · **Source:** [LeetCode 2198](https://leetcode.com/problems/number-of-single-divisor-triplets/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count triples of distinct indices (in order) whose sum is divisible by exactly one of the three values.

## Example

```text
input:  [4, 6, 7, 3, 2]
output: 12
```

## Approach

Values are at most 100, so enumerate **value triples** and multiply their frequencies.

## Complexity

- Time: O(V^3)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
