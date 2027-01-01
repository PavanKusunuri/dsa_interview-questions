# Find and Replace in String

**Difficulty:** Medium · **Source:** [LeetCode 833](https://leetcode.com/problems/find-and-replace-in-string/)

## Problem

Replace `sources[k]` with `targets[k]` at `indices[k]`, but only where it actually matches. All replacements are simultaneous.

## Example

```text
input:  "abcd", [0, 2], ["a", "cd"], ["eee", "ffff"]
output: "eeebffff"
```

## Approach

Record the valid replacements by start index, then build the output in one left-to-right pass. This avoids index shifting.

## Complexity

- Time: O(n + total source length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
