# Find the Duplicate Number

**Difficulty:** Medium · **Source:** [LeetCode 287](https://leetcode.com/problems/find-the-duplicate-number/)

## Problem

`n + 1` numbers in `1..n` contain one repeated value. Find it without modifying the array, in constant space.

## Example

```text
input:  [1, 3, 4, 2, 2]
output: 2
```

## Approach

Read `i -> nums[i]` as a linked list. The duplicate is where a **cycle begins**, found by Floyd's two pointers.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
