# Longest Substring with Each Letter at Most Twice

**Difficulty:** Easy · **Source:** [LeetCode 3090](https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/)

## Problem

Find the longest substring where no letter appears more than twice.

## Example

```text
input:  "bcbbbcba"
output: 4
```

## Approach

Grow the window and shrink from the left while the new letter appears three times.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
