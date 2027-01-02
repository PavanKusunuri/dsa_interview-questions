# Count Special Triplets

**Difficulty:** Medium · **Source:** [LeetCode 3583](https://leetcode.com/problems/count-special-triplets/)

## Problem

Count triplets whose ends are both twice the middle.

## Example

```text
input:  [6, 3, 6]
output: 1
```

## Approach

For each middle, multiply the matching counts **on its left and right**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
