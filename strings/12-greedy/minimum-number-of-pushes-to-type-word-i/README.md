# Fewest Key Pushes I

**Difficulty:** Easy · **Source:** [LeetCode 3014](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/)

## Problem

Eight keys can be assigned letters freely. The letters of `word` are distinct. Minimise pushes.

## Example

```text
input:  "abcde"
output: 5
```

## Approach

Eight letters cost 1 push, the next eight cost 2, and so on.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
