# How Many Numbers Are Smaller Than the Current Number

**Difficulty:** Easy · **Source:** [LeetCode 1365](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/)

## Problem

For each element, count how many elements are smaller.

## Example

```text
input:  [8, 1, 2, 2, 3]
output: [4, 0, 1, 1, 3]
```

## Approach

In sorted order, the answer is the **first position** of the value.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
