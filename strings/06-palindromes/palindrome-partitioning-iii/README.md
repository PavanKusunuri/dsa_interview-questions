# Palindrome Partitioning III

**Difficulty:** Hard · **Source:** [LeetCode 1278](https://leetcode.com/problems/palindrome-partitioning-iii/)

## Problem

Change the fewest characters so the string splits into exactly `k` palindromes.

## Example

```text
input:  "abc", 2
output: 1
```

## Approach

`cost[i][j]` is the changes needed to make `s[i..j]` a palindrome. Then DP over the number of parts and the end position.

## Complexity

- Time: O(n^2 * k)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
