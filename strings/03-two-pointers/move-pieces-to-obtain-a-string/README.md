# Move Pieces to Obtain a String

**Difficulty:** Medium · **Source:** [LeetCode 2337](https://leetcode.com/problems/move-pieces-to-obtain-a-string/)

## Problem

`L` pieces move left and `R` pieces move right into blanks `_`. Can `start` become `target`?

## Example

```text
input:  "_L__R__R_", "L______RR"
output: true
```

## Approach

The non-blank pieces must be in the same order, each `L` must not need to move right, and each `R` not left. Walk both with two pointers.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
