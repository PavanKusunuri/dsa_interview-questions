# Lexicographically Smallest Rotation

**Difficulty:** Hard · **Source:** Classic interview question

## Problem

Return the smallest rotation of `s` (the canonical form of a circular string).

## Example

```text
input:  "bca"
output: "abc"
```

## Approach

**Two candidates.** Compare rotations starting at `i` and `j` character by character. After `k` matches, the larger one can jump ahead by `k + 1`, discarding all those starts.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
