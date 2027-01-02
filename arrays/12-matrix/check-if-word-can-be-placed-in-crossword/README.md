# Check if Word Can Be Placed In Crossword

**Difficulty:** Medium · **Source:** [LeetCode 2018](https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/)

## Problem

Does the word fit into some slot of the crossword?

## Example

```text
input:  [["#", " ", "#"], [" ", " ", "#"], ["#", "c", " "]], "abc"
output: true
```

## Approach

Split every row and column at `#` into **slots**; a slot of equal length must match forwards or backwards.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
