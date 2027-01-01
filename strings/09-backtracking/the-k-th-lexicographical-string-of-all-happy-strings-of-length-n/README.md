# K-th Happy String

**Difficulty:** Medium · **Source:** [LeetCode 1415](https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/)

## Problem

Happy strings use `a`, `b`, `c` with no equal neighbours. Return the `k`-th of length `n`, or `""`.

## Example

```text
input:  1, 3
output: "c"
```

## Approach

There are `3 * 2^(n-1)`. Each choice for a position covers a block of `2^(remaining)` strings, so pick letters directly by dividing `k`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
