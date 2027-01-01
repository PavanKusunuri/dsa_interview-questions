# Smallest String after Any Removals

**Difficulty:** Hard · **Source:** [LeetCode 3563](https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/)

## Problem

Remove any neighbouring consecutive letters, in any order, as often as you like. Find the smallest result.

## Example

```text
input:  "abc"
output: "a"
```

## Approach

First find which substrings can **vanish completely** with interval DP. Then build the best suffix: either delete a vanishing block or keep the first letter.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
