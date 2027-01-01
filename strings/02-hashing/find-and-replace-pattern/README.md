# Find and Replace Pattern

**Difficulty:** Medium · **Source:** [LeetCode 890](https://leetcode.com/problems/find-and-replace-pattern/)

## Problem

Return the words that match `pattern` under a one-to-one letter substitution.

## Example

```text
input:  ["abc", "deq", "mee", "aqq", "dkd", "ccc"], "abb"
output: ["mee", "aqq"]
```

## Approach

Encode every string by the order in which its letters first appear (`mee` becomes `0,1,1`). A word matches when its encoding equals the pattern's.

## Complexity

- Time: O(n * L^2) with this compact encoding; O(n * L) with a map
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
