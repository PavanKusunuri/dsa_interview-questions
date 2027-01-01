# First Non-Repeating Character in a Stream

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Characters arrive one at a time. After each one, record the first character so far that has not repeated, or `#` if there is none.

## Example

```text
input:  "aabc"
output: "a#bb"
```

## Approach

Keep counts plus a **queue** of candidates in arrival order. After each character, pop from the front while the front has repeated. Each character enters and leaves the queue at most once.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
