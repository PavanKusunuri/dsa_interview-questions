# Fewest Balanced Pieces

**Difficulty:** Medium · **Source:** [LeetCode 3144](https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/)

## Problem

Split into the fewest substrings in which every present character occurs equally often.

## Example

```text
input:  "fabccddg"
output: 3
```

## Approach

`dp[i]` tries every last piece, extending it leftwards while tracking the counts. A piece is balanced when `max * distinct == length`.

## Complexity

- Time: O(n^2 * 26)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
