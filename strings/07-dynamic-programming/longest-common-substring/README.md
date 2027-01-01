# Longest Common Substring

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Find the length of the longest **contiguous** block shared by both strings.

## Example

```text
input:  "ABABC", "BABCA"
output: 4
```

## Approach

`dp[i][j]` = length of the common suffix ending at `a[i]` and `b[j]`. A match extends the diagonal; a mismatch resets to 0. Iterate `j` backwards to use one row.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
