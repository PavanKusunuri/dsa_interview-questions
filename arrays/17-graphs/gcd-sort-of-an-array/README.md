# GCD Sort of an Array

**Difficulty:** Hard · **Source:** [LeetCode 1998](https://leetcode.com/problems/gcd-sort-of-an-array/)

## Problem

Can the array be sorted using swaps between numbers sharing a factor?

## Example

```text
input:  [7, 21, 3]
output: true
```

## Approach

**Union each number with its prime factors**; every element must share a group with the one that belongs in its place.

## Complexity

- Time: O(n sqrt(max))
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
