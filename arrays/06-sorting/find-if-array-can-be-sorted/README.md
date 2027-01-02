# Find if Array Can Be Sorted

**Difficulty:** Medium · **Source:** [LeetCode 3011](https://leetcode.com/problems/find-if-array-can-be-sorted/)

## Problem

Can swapping neighbours with equal bit counts sort the array?

## Example

```text
input:  [8, 4, 2, 30, 15]
output: true
```

## Approach

Each block of equal bit count can be sorted internally, so **blocks must not overlap**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
