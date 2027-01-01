# Most Deletion Operations on a String

**Difficulty:** Hard · **Source:** [LeetCode 2430](https://leetcode.com/problems/maximum-deletions-on-a-string/)

## Problem

Each step deletes the whole string, or the first `i` letters if the next `i` are identical to them. Maximise the steps.

## Example

```text
input:  "abcabcdabc"
output: 2
```

## Approach

Precompute the **longest common prefix** of every pair of suffixes, then `dp[i] = 1 + max(dp[i + k])` for every `k` with `lcp[i][i + k] >= k`.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
