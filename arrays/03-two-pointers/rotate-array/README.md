# Rotate Array

**Difficulty:** Medium · **Source:** [LeetCode 189](https://leetcode.com/problems/rotate-array/)

## Problem

Rotate the array right by `k` steps, in place.

## Example

```text
input:      [1, 2, 3, 4, 5, 6, 7], 3
after call: [5, 6, 7, 1, 2, 3, 4]
```

## Approach

**Reverse three times:** the whole array, then the first `k`, then the rest.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
