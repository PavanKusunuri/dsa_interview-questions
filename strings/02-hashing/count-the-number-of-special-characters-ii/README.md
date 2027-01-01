# Special Letters II

**Difficulty:** Medium · **Source:** [LeetCode 3121](https://leetcode.com/problems/count-the-number-of-special-characters-ii/)

## Problem

Count letters whose every lower-case occurrence comes before the first upper-case one.

## Example

```text
input:  "aaAbcBC"
output: 3
```

## Approach

Compare the **last** lower-case index with the **first** upper-case index.

## Complexity

- Time: O(n)
- Space: O(52)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
