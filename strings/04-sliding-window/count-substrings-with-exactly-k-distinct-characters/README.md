# Count Substrings with Exactly K Distinct Characters

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Count substrings that contain exactly `k` distinct characters.

## Example

```text
input:  "pqpqs", 2
output: 7
```

## Approach

"Exactly k" is awkward for a window, but "at most k" is easy, and `exactly(k) = atMost(k) - atMost(k - 1)`. In `atMost`, each end index contributes the window length.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
