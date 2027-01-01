# Pairs with the Same Letter Set

**Difficulty:** Easy · **Source:** [LeetCode 2506](https://leetcode.com/problems/count-pairs-of-similar-strings/)

## Problem

Count pairs of words made of the same set of letters.

## Example

```text
input:  ["aba", "aabb", "abcd", "bac", "aabc"]
output: 2
```

## Approach

Use a bitmask of the letters as the key and count earlier matches.

## Complexity

- Time: O(total length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
