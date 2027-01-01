# Reverse Letters, then Specials

**Difficulty:** Easy · **Source:** [LeetCode 3823](https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/)

## Problem

Reverse the letters among their positions and the other characters among theirs.

## Example

```text
input:  ")ebc#da@f("
output: "(fad@cb#e)"
```

## Approach

Collect each group and refill positions by popping from the end.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
