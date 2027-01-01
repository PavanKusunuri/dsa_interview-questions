# Find K-th Bit in N-th Binary String

**Difficulty:** Medium · **Source:** [LeetCode 1545](https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/)

## Problem

`S1 = "0"`, `Sn = S(n-1) + "1" + reverse(invert(S(n-1)))`. Return the `k`-th character of `Sn`.

## Example

```text
input:  3, 1
output: "0"
```

## Approach

Recurse without building the string. The middle is `1`; a position in the right half mirrors one in the left half, inverted.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
