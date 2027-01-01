# Print the Longest Common Subsequence

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return one longest common subsequence itself, not just its length.

## Example

```text
input:  "abcde", "ace"
output: "ace"
```

## Approach

Fill the LCS table on **suffixes**, then walk forward from the start: take matching characters, otherwise move toward the larger value.

## Complexity

- Time: O(n * m)
- Space: O(n * m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
