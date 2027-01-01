# Fewest Deci-Binary Numbers

**Difficulty:** Medium · **Source:** [LeetCode 1689](https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/)

## Problem

Write the number as a sum of numbers that use only digits 0 and 1. How few are needed?

## Example

```text
input:  "32"
output: 3
```

## Approach

Each addend contributes at most 1 per digit, so the answer is the **largest digit**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
