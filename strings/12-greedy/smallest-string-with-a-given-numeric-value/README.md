# Smallest String with a Given Numeric Value

**Difficulty:** Medium · **Source:** [LeetCode 1663](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/)

## Problem

Build the smallest string of length `n` whose letter values (`a`=1) add up to `k`.

## Example

```text
input:  3, 27
output: "aay"
```

## Approach

Start with all `a`s, then push the surplus as far **right** as possible, adding up to 25 per position.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
