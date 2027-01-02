# Count Nice Pairs in an Array

**Difficulty:** Medium · **Source:** [LeetCode 1814](https://leetcode.com/problems/count-nice-pairs-in-an-array/)

## Problem

Count pairs with `a + rev(b) == b + rev(a)`.

## Example

```text
input:  [42, 11, 1, 97]
output: 2
```

## Approach

Rearranged, the two need the same **`x - rev(x)`**.

## Complexity

- Time: O(n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
