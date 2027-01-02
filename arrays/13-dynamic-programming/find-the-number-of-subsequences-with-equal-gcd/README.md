# Find the Number of Subsequences With Equal GCD

**Difficulty:** Hard · **Source:** [LeetCode 3336](https://leetcode.com/problems/find-the-number-of-subsequences-with-equal-gcd/)

## Problem

Count pairs of disjoint subsequences with the same GCD.

## Example

```text
input:  [1, 2, 3, 4]
output: 10
```

## Approach

DP over the **pair of GCDs so far**: skip each element or add it to either side.

## Complexity

- Time: O(n V^2)
- Space: O(V^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
