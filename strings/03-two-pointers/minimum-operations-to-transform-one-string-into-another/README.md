# Transform A into B by Moving Characters to the Front

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

The only operation takes any character of `a` and moves it to the front. Find the fewest operations to obtain `b`, or -1.

## Example

```text
input:  "EACBD", "EABCD"
output: 3
```

## Approach

Impossible unless the letter counts match. Otherwise match from the **back**: characters of `a` that already appear in order as the suffix of `b` can stay; every other one must move.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
