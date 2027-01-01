# Flips to Avoid 011 and 110

**Difficulty:** Medium · **Source:** [LeetCode 3922](https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/)

## Problem

Flip the fewest bits so that neither `011` nor `110` appears as a subsequence.

## Example

```text
input:  "1010"
output: 1
```

## Approach

Only a few shapes qualify: at most one `1`, all `1`s, or exactly two `1`s at **both ends**. Take the cheapest.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
