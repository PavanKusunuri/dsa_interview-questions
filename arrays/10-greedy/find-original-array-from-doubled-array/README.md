# Find Original Array From Doubled Array

**Difficulty:** Medium · **Source:** [LeetCode 2007](https://leetcode.com/problems/find-original-array-from-doubled-array/)

## Problem

Recover the original array from its shuffled doubled version.

## Example

```text
input:  [1, 3, 4, 2, 6, 8]
output: [1, 3, 4]
```

## Approach

The **smallest remaining value** must be an original; remove it and its double.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
