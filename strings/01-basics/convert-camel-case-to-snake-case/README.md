# Convert camelCase to snake_case

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Convert a camelCase identifier into snake_case.

## Example

```text
input:  "helloWorld"
output: "hello_world"
```

## Approach

Insert `_` before each upper-case letter that is not first, then lower-case.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
