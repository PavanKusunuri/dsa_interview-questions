# Capitalize the First Letter of Each Word

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Upper-case the first letter of every word, leaving the other characters and the spacing unchanged.

## Example

```text
input:  "hello world"
output: "Hello World"
```

## Approach

Upper-case a character when it is not a space and it is first or follows a space. This keeps repeated spaces intact, which `split()` would not.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
