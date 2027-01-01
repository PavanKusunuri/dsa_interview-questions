# Boyer-Moore-Horspool Search

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Return the first index of `pattern` in `text`, skipping ahead on mismatches.

## Example

```text
input:  "here is a simple example", "example"
output: 17
```

## Approach

Compare the window, then shift by how far the window's **last character** is from the end of the pattern. Characters not in the pattern allow a full-length jump. It is very fast on real text.

## Complexity

- Time: O(n / m) best case, O(n * m) worst case
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
