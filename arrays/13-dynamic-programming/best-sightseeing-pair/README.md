# Best Sightseeing Pair

**Difficulty:** Medium · **Source:** [LeetCode 1014](https://leetcode.com/problems/best-sightseeing-pair/)

## Problem

Best `values[i] + values[j] + i - j` with `i < j`.

## Example

```text
input:  [8, 1, 5, 2, 6]
output: 11
```

## Approach

Carry the best **`values[i] + i`** seen so far and combine it with `values[j] - j`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
