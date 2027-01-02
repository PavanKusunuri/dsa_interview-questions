# Maximize Greatness of an Array

**Difficulty:** Medium · **Source:** [LeetCode 2592](https://leetcode.com/problems/maximize-greatness-of-an-array/)

## Problem

Most positions where a rearranged array beats the original.

## Example

```text
input:  [1, 3, 5, 2, 1, 3, 1]
output: 4
```

## Approach

Sort, and **let each value beat the smallest one not yet beaten**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
