# Valid Triangle Number

**Difficulty:** Medium · **Source:** [LeetCode 611](https://leetcode.com/problems/valid-triangle-number/)

## Problem

Count triples of side lengths that form a triangle.

## Example

```text
input:  [2, 2, 3, 4]
output: 3
```

## Approach

Sort and fix the **longest side**; two pointers count pairs whose sum exceeds it.

## Complexity

- Time: O(n^2)
- Space: O(1) besides sorting

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
