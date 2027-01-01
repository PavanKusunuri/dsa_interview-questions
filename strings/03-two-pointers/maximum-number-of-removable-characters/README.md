# Maximum Removable Characters

**Difficulty:** Medium · **Source:** [LeetCode 1898](https://leetcode.com/problems/maximum-number-of-removable-characters/)

## Problem

Remove the first `k` indices of `removable` from `s`. Find the largest `k` that keeps `p` a subsequence.

## Example

```text
input:  "abcacb", "ab", [3, 1, 0]
output: 2
```

## Approach

Feasibility is monotonic, so **binary search** on `k` with a subsequence check.

## Complexity

- Time: O((n + k) log k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
