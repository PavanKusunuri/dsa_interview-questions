# Smallest Permutation above a Target

**Difficulty:** Medium · **Source:** [LeetCode 3720](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/)

## Problem

Find the smallest rearrangement of `s` that is strictly greater than `target`, or `""`.

## Example

```text
input:  "abc", "bba"
output: "bca"
```

## Approach

Keep the **longest possible prefix** of `target`, put the smallest larger letter next, then the remaining letters in order.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
