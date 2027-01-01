# Search Suggestions System

**Difficulty:** Medium · **Source:** [LeetCode 1268](https://leetcode.com/problems/search-suggestions-system/)

## Problem

After each typed letter, suggest up to three products (alphabetically) with that prefix.

## Example

```text
input:  ["mobile", "mouse", "moneypot", "monitor", "mousepad"], "mouse"
output: [["mobile", "moneypot", "monitor"], ["mobile", "moneypot", "monitor"], ["mouse", "mousepad"], ["mouse", "mousepad"], ["mouse", "mousepad"]]
```

## Approach

Sort the products. All matches of a prefix are **contiguous**, starting at its lower bound, so binary search and take up to three.

## Complexity

- Time: O(n log n + m * (log n + 3))
- Space: O(1) beyond sorting and output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
