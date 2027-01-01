# Longest Word in Dictionary through Deleting

**Difficulty:** Medium · **Source:** [LeetCode 524](https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/)

## Problem

Find the longest dictionary word that is a subsequence of `s`. Break ties alphabetically.

## Example

```text
input:  "abpcplea", ["ale", "apple", "monkey", "plea"]
output: "apple"
```

## Approach

Test each candidate with the two-pointer subsequence check, keeping the best by `(longer, then smaller)`.

## Complexity

- Time: O(n * m) for n words and m = len(s)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
