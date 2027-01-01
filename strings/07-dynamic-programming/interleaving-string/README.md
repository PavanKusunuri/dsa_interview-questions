# Interleaving String

**Difficulty:** Medium · **Source:** [LeetCode 97](https://leetcode.com/problems/interleaving-string/)

## Problem

Can `s3` be formed by interleaving `s1` and `s2` while keeping each one's order?

## Example

```text
input:  "aabcc", "dbbca", "aadbbcbcac"
output: true
```

## Approach

`dp[i][j]` = first `i` of `s1` and `j` of `s2` can form the first `i + j` of `s3`. Come from above (use `s1`) or from the left (use `s2`). One row suffices.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
