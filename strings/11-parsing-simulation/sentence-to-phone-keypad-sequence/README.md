# Sentence to Old Phone Keypad Presses

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Convert an upper-case sentence into the key presses of a multi-tap keypad (`C` is `222`, space is `0`).

## Example

```text
input:  "GFG"
output: "43334"
```

## Approach

Build the letter-to-presses table from the key groups, then concatenate.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
