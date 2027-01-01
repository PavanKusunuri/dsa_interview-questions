# Number of Lines to Write a String

**Difficulty:** Easy · **Source:** [LeetCode 806](https://leetcode.com/problems/number-of-lines-to-write-string/)

## Problem

Each letter has a width and a line holds 100 units. Return the number of lines used and the width of the last one.

## Example

```text
input:  [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10], "abcdefghijklmnopqrstuvwxyz"
output: [3, 60]
```

## Approach

Add widths greedily and start a new line when the next letter would not fit.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
