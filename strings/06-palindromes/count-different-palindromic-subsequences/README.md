# Count Different Palindromic Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 730](https://leetcode.com/problems/count-different-palindromic-subsequences/)

## Problem

Count **distinct** non-empty palindromic subsequences, modulo 1e9+7.

## Example

```text
input:  "bccb"
output: 6
```

## Approach

For range `[i, j]` and each outer letter `c`, let `l` and `r` be the first and last `c` inside the range:
- no `c`: nothing
- `l == r`: just `"c"`
- otherwise: `"c"`, `"cc"`, and `c + p + c` for every palindrome `p` strictly inside

Grouping by outer letter guarantees nothing is counted twice.

## Complexity

- Time: O(4 * n^2) with the alphabet `abcd`
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
