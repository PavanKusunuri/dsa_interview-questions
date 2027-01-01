# Change Fewest Letters to Meet a Condition

**Difficulty:** Medium · **Source:** [LeetCode 1737](https://leetcode.com/problems/change-minimum-characters-to-satisfy-one-of-three-conditions/)

## Problem

Make every letter of `a` smaller than every letter of `b`, or the reverse, or make both one single letter.

## Example

```text
input:  "aba", "caa"
output: 2
```

## Approach

For the third condition keep the most common letter. For the others try each **boundary letter** and count, with prefix sums, who is on the wrong side.

## Complexity

- Time: O(n + m + 26)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
