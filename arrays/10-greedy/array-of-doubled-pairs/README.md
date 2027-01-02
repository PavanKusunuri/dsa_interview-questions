# Array of Doubled Pairs

**Difficulty:** Medium · **Source:** [LeetCode 954](https://leetcode.com/problems/array-of-doubled-pairs/)

## Problem

Can the array be arranged into pairs `(a, 2a)`?

## Example

```text
input:  [3, 1, 3, 6]
output: false
```

## Approach

Process by **increasing absolute value**: each remaining `x` must consume a `2x`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
