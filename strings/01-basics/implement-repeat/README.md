# Implement repeat()

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Return `s` repeated `count` times (`count >= 0`) without the built-in repeat or string multiplication.

## Example

```text
input:  "ab", 3
output: "ababab"
```

## Approach

**Doubling** (like fast exponentiation): look at `count` bit by bit, double the block each step, and append the block when the bit is set. This needs only O(log count) concatenations.

## Complexity

- Time: O(n * count)
- Space: O(n * count)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
