# Plus One

**Difficulty:** Easy · **Source:** [LeetCode 66](https://leetcode.com/problems/plus-one/)

## Problem

Add one to a number given as a list of digits.

## Example

```text
input:  [1, 2, 3]
output: [1, 2, 4]
```

## Approach

Walk from the end turning 9s into 0s; the **first non-9** absorbs the carry.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
