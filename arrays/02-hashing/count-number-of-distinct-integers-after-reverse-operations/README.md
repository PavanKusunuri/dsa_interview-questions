# Count Number of Distinct Integers After Reverse Operations

**Difficulty:** Medium · **Source:** [LeetCode 2442](https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/)

## Problem

Distinct values after appending every number's digit reversal.

## Example

```text
input:  [1, 13, 10, 12, 31]
output: 6
```

## Approach

Put originals and reversals in **one set**.

## Complexity

- Time: O(n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
