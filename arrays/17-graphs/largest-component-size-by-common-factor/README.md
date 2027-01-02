# Largest Component Size by Common Factor

**Difficulty:** Hard · **Source:** [LeetCode 952](https://leetcode.com/problems/largest-component-size-by-common-factor/)

## Problem

Largest group of numbers linked through shared factors.

## Example

```text
input:  [4, 6, 15, 35]
output: 4
```

## Approach

**Union each number with its prime factors**; numbers sharing a prime end up together.

## Complexity

- Time: O(n sqrt(m))
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
