# Minimum Swaps to Make Strings Equal

**Difficulty:** Medium · **Source:** [LeetCode 1247](https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/)

## Problem

Both strings use only `x` and `y`. One swap exchanges `s1[i]` with `s2[j]`. Return the fewest swaps, or -1.

## Example

```text
input:  "xx", "yy"
output: 1
```

## Approach

Count mismatches of each kind (`x/y` and `y/x`). Two of the same kind cost one swap; one of each left over costs two. An odd total is impossible.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
