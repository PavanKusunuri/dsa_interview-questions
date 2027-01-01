# Smallest Palindrome by Replacing

**Difficulty:** Easy · **Source:** [LeetCode 2697](https://leetcode.com/problems/lexicographically-smallest-palindrome/)

## Problem

Change the fewest letters to get a palindrome, choosing the lexicographically smallest.

## Example

```text
input:  "egcfe"
output: "efcfe"
```

## Approach

Each mirrored pair becomes the smaller of the two letters.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
