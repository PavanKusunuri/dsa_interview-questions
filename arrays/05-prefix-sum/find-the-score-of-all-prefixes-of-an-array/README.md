# Find the Score of All Prefixes of an Array

**Difficulty:** Medium · **Source:** [LeetCode 2640](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/)

## Problem

Running total of each element plus the largest value seen so far.

## Example

```text
input:  [2, 3, 7, 5, 10]
output: [4, 10, 24, 36, 56]
```

## Approach

Track the **running maximum and running score** together.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
