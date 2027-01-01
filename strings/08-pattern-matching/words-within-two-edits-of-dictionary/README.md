# Words Within Two Edits

**Difficulty:** Medium · **Source:** [LeetCode 2452](https://leetcode.com/problems/words-within-two-edits-of-dictionary/)

## Problem

All words have equal length. Return the queries that differ from some dictionary word in at most two positions.

## Example

```text
input:  ["word", "note", "ants", "wood"], ["wood", "joke", "moat"]
output: ["word", "note", "wood"]
```

## Approach

Compare each query with each word; the limits are small.

## Complexity

- Time: O(q * d * L)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
