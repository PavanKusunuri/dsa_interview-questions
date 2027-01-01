# Next Permutation of a String

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return the next larger arrangement of the same characters; after the largest, wrap to the smallest.

## Example

```text
input:  "abc"
output: "acb"
```

## Approach

1. Find the rightmost index where `s[i] < s[i+1]`.
2. Swap `s[i]` with the rightmost character greater than it.
3. Reverse everything after `i`.

## Complexity

- Time: O(n)
- Space: O(n), since strings are immutable

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
