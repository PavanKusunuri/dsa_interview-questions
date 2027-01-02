# Find the Array Concatenation Value

**Difficulty:** Easy · **Source:** [LeetCode 2562](https://leetcode.com/problems/find-the-array-concatenation-value/)

## Problem

Sum of concatenations of the first and last elements, shrinking inwards.

## Example

```text
input:  [7, 52, 2, 4]
output: 596
```

## Approach

**Two pointers** from both ends; a middle element is added as is.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
