# Find Duplicate Characters

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Return each character that appears more than once, in order of first appearance.

## Example

```text
input:  "programming"
output: ["r", "g", "m"]
```

## Approach

Count all characters, then keep those with a count above one.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
