# Maximum of Absolute Value Expression

**Difficulty:** Medium · **Source:** [LeetCode 1131](https://leetcode.com/problems/maximum-of-absolute-value-expression/)

## Problem

Largest `|a[i] - a[j]| + |b[i] - b[j]| + |i - j|`.

## Example

```text
input:  [1, 2, 3, 4], [-1, 4, 5, 6]
output: 13
```

## Approach

Removing the absolute values gives **four sign patterns**; each is a max minus a min.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
