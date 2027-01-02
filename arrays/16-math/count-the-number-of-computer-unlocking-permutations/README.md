# Count the Number of Computer Unlocking Permutations

**Difficulty:** Medium · **Source:** [LeetCode 3577](https://leetcode.com/problems/count-the-number-of-computer-unlocking-permutations/)

## Problem

Count valid unlock orders starting from computer 0.

## Example

```text
input:  [1, 2, 3]
output: 2
```

## Approach

Every other computer must be harder than computer 0, and then **any order** works: `(n - 1)!`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
