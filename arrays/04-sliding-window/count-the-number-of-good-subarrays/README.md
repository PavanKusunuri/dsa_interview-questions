# Count the Number of Good Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2537](https://leetcode.com/problems/count-the-number-of-good-subarrays/)

## Problem

Count subarrays containing at least `k` equal pairs.

## Example

```text
input:  [1, 1, 1, 1, 1], 10
output: 1
```

## Approach

**Sliding window** tracking the pair count; every start left of the shrunken window works.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
