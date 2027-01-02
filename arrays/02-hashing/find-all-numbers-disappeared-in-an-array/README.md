# Find All Numbers Disappeared in an Array

**Difficulty:** Easy · **Source:** [LeetCode 448](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/)

## Problem

List the numbers in `1..n` that are missing from the array.

## Example

```text
input:  [4, 3, 2, 7, 8, 2, 3, 1]
output: [5, 6]
```

## Approach

**Negate the slot** that each value points to; the slots left positive name the missing numbers.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
