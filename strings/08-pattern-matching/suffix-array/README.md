# Suffix Array Construction

**Difficulty:** Hard · **Source:** Classic interview question

## Problem

Return the start indices of all suffixes in sorted order.

## Example

```text
input:  "banana"
output: [5, 3, 1, 0, 4, 2]
```

## Approach

**Prefix doubling:** rank suffixes by their first character, then repeatedly sort by the pair (rank of first `k`, rank of next `k`), doubling `k` until all ranks differ.

## Complexity

- Time: O(n log^2 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
