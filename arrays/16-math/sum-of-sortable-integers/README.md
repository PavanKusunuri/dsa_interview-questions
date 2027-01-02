# Sum of Sortable Integers

**Difficulty:** Hard · **Source:** [LeetCode 3886](https://leetcode.com/problems/sum-of-sortable-integers/)

## Problem

Sum of block sizes for which rotating blocks can sort the array.

## Example

```text
input:  [3, 1, 2]
output: 3
```

## Approach

For each divisor, every block must be a **rotation of that block of the sorted array**.

## Complexity

- Time: O(n d(n))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
