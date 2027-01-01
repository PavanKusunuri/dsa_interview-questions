# Most Removals Keeping a Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 3316](https://leetcode.com/problems/find-maximum-removals-from-source-string/)

## Problem

Remove as many of the target indices as possible while `pattern` stays a subsequence of `source`.

## Example

```text
input:  "abbaa", "aba", [0, 1, 2]
output: 1
```

## Approach

`dp[j]` is the fewest **target positions used** to match the first `j` pattern letters; every unused target index can be removed.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
