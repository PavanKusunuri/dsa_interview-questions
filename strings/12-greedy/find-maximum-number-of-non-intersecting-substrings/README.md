# Most Disjoint Same-Ended Substrings

**Difficulty:** Medium · **Source:** [LeetCode 3557](https://leetcode.com/problems/find-maximum-number-of-non-intersecting-substrings/)

## Problem

Choose as many non-overlapping substrings of length at least 4 that start and end with the same letter.

## Example

```text
input:  "abcdeafdef"
output: 2
```

## Approach

Greedy by **earliest end**: since the last cut, remember each letter's first position and cut as soon as one reaches length 4.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
