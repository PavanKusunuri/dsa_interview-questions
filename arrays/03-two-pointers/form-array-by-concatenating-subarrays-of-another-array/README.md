# Form Array by Concatenating Subarrays of Another Array

**Difficulty:** Medium · **Source:** [LeetCode 1764](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/)

## Problem

Can the groups be found in order as separate subarrays?

## Example

```text
input:  [[1, -1, -1], [3, -2, 0]], [1, -1, 0, 1, -1, -1, 3, -2, 0]
output: true
```

## Approach

**Greedy:** match each group at its earliest position, then continue after it.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
