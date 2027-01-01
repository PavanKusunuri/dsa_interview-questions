# Sum of Numbers in a String

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Add up every run of digits found in a string.

## Example

```text
input:  "1abc23"
output: 24
```

## Approach

Build the current number digit by digit and add it whenever the run ends.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
