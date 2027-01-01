# Find the Shortest Superstring

**Difficulty:** Hard · **Source:** [LeetCode 943](https://leetcode.com/problems/find-the-shortest-superstring/)

## Problem

Return a shortest string containing every word. No word is inside another.

## Example

```text
input:  ["alex", "loves", "leetcode"]
output: 17
```

## Approach

Travelling salesman: precompute pairwise overlaps, then `dp[mask][last]` over subsets. `superstring_length` checks the result, since ties are allowed.

## Complexity

- Time: O(n^2 * 2^n * L)
- Space: O(n * 2^n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
