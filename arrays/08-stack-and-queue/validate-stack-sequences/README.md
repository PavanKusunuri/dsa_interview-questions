# Validate Stack Sequences

**Difficulty:** Medium · **Source:** [LeetCode 946](https://leetcode.com/problems/validate-stack-sequences/)

## Problem

Could these push and pop orders come from one stack?

## Example

```text
input:  [1, 2, 3, 4, 5], [4, 5, 3, 2, 1]
output: true
```

## Approach

**Simulate:** push each value, then pop while the top matches the next expected pop.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
