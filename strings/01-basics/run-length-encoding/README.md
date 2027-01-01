# Run-Length Encoding and Decoding

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Encode runs of repeated characters as `count` + `character` (`"aaab"` becomes `"3a1b"`), and decode them back. The input has no digits.

## Example

```text
input:  "aaabccccccccccccd"
output: "3a1b12c1d"
```

## Approach

- **Encode:** walk run by run and emit the run length and the character.
- **Decode:** accumulate digits (counts can exceed 9) until a non-digit, then repeat that character.

The tests call `encode`; `decode` is its inverse.

## Complexity

- Time: O(n) in the size of the decoded string
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
