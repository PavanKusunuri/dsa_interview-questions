# Construct Uniform Parity Array I

**Difficulty:** Easy · **Source:** [LeetCode 3875](https://leetcode.com/problems/construct-uniform-parity-array-i/)

## Problem

Can every element be made the same parity by optionally subtracting another?

## Example

```text
input:  [2, 3]
output: true
```

## Approach

**Always possible**: if any odd value exists, subtract it from the evens; otherwise all are even.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
