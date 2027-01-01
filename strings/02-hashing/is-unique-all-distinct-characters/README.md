# Are All Characters Unique?

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Does a string of lower-case letters contain any repeated character? Follow-up: without extra data structures.

## Example

```text
input:  "abcdef"
output: true
```

## Approach

Use a 26-bit **mask** as the set: stop as soon as a bit is already on. With a general alphabet, use a set.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
