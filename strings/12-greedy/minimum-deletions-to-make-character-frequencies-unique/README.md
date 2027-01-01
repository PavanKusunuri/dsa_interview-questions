# Make Character Frequencies Unique

**Difficulty:** Medium · **Source:** [LeetCode 1647](https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/)

## Problem

Delete the fewest characters so no two letters have the same frequency.

## Example

```text
input:  "aab"
output: 0
```

## Approach

For each frequency, lower it until it is unused (or zero), counting each deletion.

## Complexity

- Time: O(n + 26^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
