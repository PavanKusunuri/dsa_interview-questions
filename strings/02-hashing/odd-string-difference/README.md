# The Odd Difference String

**Difficulty:** Easy · **Source:** [LeetCode 2451](https://leetcode.com/problems/odd-string-difference/)

## Problem

All words but one share the same list of neighbouring letter differences. Return the odd one.

## Example

```text
input:  ["adc", "wzy", "abc"]
output: "abc"
```

## Approach

Group the words by their difference tuple and pick the group of size 1.

## Complexity

- Time: O(n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
