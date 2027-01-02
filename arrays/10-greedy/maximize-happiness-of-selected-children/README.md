# Maximize Happiness of Selected Children

**Difficulty:** Medium · **Source:** [LeetCode 3075](https://leetcode.com/problems/maximize-happiness-of-selected-children/)

## Problem

Largest total happiness from `k` picks when the others keep losing one.

## Example

```text
input:  [1, 2, 3], 2
output: 4
```

## Approach

Pick **in descending order**; the `i`-th pick has lost `i`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
