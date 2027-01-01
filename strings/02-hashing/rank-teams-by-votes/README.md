# Rank Teams by Votes

**Difficulty:** Medium · **Source:** [LeetCode 1366](https://leetcode.com/problems/rank-teams-by-votes/)

## Problem

Teams are ranked by first-place votes, ties broken by second place and so on, then alphabetically.

## Example

```text
input:  ["ABC", "ACB", "ABC", "ACB", "ACB"]
output: "ACB"
```

## Approach

For each team build a vector of counts per position, then sort by that vector (descending) and the letter.

## Complexity

- Time: O(v * t + t^2 log t)
- Space: O(t^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
