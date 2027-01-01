# Similar String Groups

**Difficulty:** Hard · **Source:** [LeetCode 839](https://leetcode.com/problems/similar-string-groups/)

## Problem

Anagrams are similar if one swap (or none) makes them equal. Count the connected groups.

## Example

```text
input:  ["tars", "rats", "arts", "star"]
output: 2
```

## Approach

Compare every pair (similar means 0 or 2 differing positions) and merge with Union-Find.

## Complexity

- Time: O(n^2 * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
