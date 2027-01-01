# Count Distinct Substrings

**Difficulty:** Hard · **Source:** Classic interview question

## Problem

Count the different non-empty substrings of `s`.

## Example

```text
input:  "abc"
output: 6
```

## Approach

Insert every suffix into a **trie**: each trie node is one distinct substring. This is short and clear for O(n^2) sizes.

For large inputs use a suffix array with LCP, or a suffix automaton.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
