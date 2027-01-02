# Beautiful Array

**Difficulty:** Medium · **Source:** [LeetCode 932](https://leetcode.com/problems/beautiful-array/)

## Problem

Build a permutation of `1..n` with no `k` between `i` and `j` such that `2 * a[k] = a[i] + a[j]`.

## Example

```text
input:  1
output: [1]   (other answers may also be valid)
```

## Approach

**Divide and conquer:** put all odd-mapped values before all even-mapped ones; an odd plus an even is never twice anything.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
