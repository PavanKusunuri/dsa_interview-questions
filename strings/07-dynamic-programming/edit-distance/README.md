# Edit Distance

**Difficulty:** Medium · **Source:** [LeetCode 72](https://leetcode.com/problems/edit-distance/)

## Problem

Find the minimum number of insertions, deletions and replacements turning `word1` into `word2`.

## Example

```text
input:  "horse", "ros"
output: 3
```

## Approach

`dp[i][j]` = cost for the prefixes. If the last characters match, it is `dp[i-1][j-1]`. Otherwise it is 1 plus the cheapest of:
- `dp[i-1][j]` (delete)
- `dp[i][j-1]` (insert)
- `dp[i-1][j-1]` (replace)

Base case: turning a prefix into the empty string costs its length.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
