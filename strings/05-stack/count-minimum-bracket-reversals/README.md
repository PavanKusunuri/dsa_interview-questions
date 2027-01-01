# Minimum Bracket Reversals

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Using only `{` and `}`, find the fewest reversals to balance the string, or -1.

## Example

```text
input:  "}{{}}{{{"
output: 3
```

## Approach

Cancel matched pairs. What remains looks like `}}}{{{`: `c` closers then `o` openers. It needs `ceil(c/2) + ceil(o/2)` reversals. An odd length is impossible.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
