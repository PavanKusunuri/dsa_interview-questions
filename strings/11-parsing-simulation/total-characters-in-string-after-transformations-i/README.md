# Length after Alphabet Transformations I

**Difficulty:** Medium · **Source:** [LeetCode 3335](https://leetcode.com/problems/total-characters-in-string-after-transformations-i/)

## Problem

Each step turns `z` into `ab` and every other letter into the next one. Find the length after `t` steps, modulo 1e9+7.

## Example

```text
input:  "abcyy", 2
output: 7
```

## Approach

Only the **count of each letter** matters, so rotate a table of 26 counts.

## Complexity

- Time: O(n + 26 t)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
