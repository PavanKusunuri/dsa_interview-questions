# All Interleavings of Two Strings

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return every way to merge two strings while keeping each one's own order.

## Example

```text
input:  "AB", "C"
output: ["ABC", "ACB", "CAB"]
```

## Approach

At each step take the next character of either string. There are `C(m+n, m)` results.

## Complexity

- Time: O((m+n) * C(m+n, m))
- Space: O(m+n) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
