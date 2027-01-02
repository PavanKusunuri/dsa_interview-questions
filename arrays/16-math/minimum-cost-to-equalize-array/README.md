# Minimum Cost to Equalize Array

**Difficulty:** Hard · **Source:** [LeetCode 3139](https://leetcode.com/problems/minimum-cost-to-equalize-array/)

## Problem

Cheapest way to make all elements equal using single and paired increments.

## Example

```text
input:  [4, 1], 5, 2
output: 15
```

## Approach

Try **every target up to twice the maximum**; pair as much as the largest deficit allows.

## Complexity

- Time: O(n + max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
