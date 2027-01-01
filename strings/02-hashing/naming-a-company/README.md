# Naming a Company

**Difficulty:** Hard · **Source:** [LeetCode 2306](https://leetcode.com/problems/naming-a-company/)

## Problem

Swap the first letters of two ideas; the pair is valid if neither new word is an existing idea. Count valid ordered names.

## Example

```text
input:  ["coffee", "donuts", "time", "toffee"]
output: 6
```

## Approach

Group suffixes by first letter. For two letters, only suffixes **not shared** by both can be swapped.

## Complexity

- Time: O(26^2 * n)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
