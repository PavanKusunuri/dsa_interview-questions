# Count Palindromic Subsequences

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Count palindromic subsequences, where different positions count separately.

## Example

```text
input:  "abcd"
output: 4
```

## Approach

For range `[i, j]` use inclusion-exclusion: `dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]`. If the ends match, add `dp[i+1][j-1] + 1` for the palindromes wrapped in that pair.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
