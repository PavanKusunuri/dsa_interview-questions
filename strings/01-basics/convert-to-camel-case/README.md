# Convert to camelCase

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Turn `snake_case`, `kebab-case` or spaced words into `camelCase`.

## Example

```text
input:  "hello_world"
output: "helloWorld"
```

## Approach

Split on the separators, lower-case everything, and capitalise the first letter of every word after the first.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
