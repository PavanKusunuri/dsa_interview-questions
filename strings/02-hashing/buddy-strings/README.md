# Buddy Strings

**Difficulty:** Easy · **Source:** [LeetCode 859](https://leetcode.com/problems/buddy-strings/)

## Problem

Can exactly one swap of two positions in `s` produce `goal`?

## Example

```text
input:  "ab", "ba"
output: true
```

## Approach

- Lengths must match.
- If `s == goal`, a swap must change nothing, so `s` needs a repeated letter.
- Otherwise exactly two positions differ, and they mirror each other.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
