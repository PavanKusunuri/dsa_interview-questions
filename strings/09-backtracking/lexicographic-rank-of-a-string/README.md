# Lexicographic Rank of a String

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

A string has distinct characters. Find its 1-based rank among all its permutations in sorted order.

## Example

```text
input:  "acb"
output: 2
```

## Approach

For each position, count the unused characters smaller than the current one; each accounts for `(remaining - 1)!` earlier permutations. No permutations are generated.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
