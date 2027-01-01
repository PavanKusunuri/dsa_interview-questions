# Map Words by Weight

**Difficulty:** Easy · **Source:** [LeetCode 3838](https://leetcode.com/problems/weighted-word-mapping/)

## Problem

Each word's letter weights are summed mod 26 and mapped to a letter, with 0 as `z` and 25 as `a`.

## Example

```text
input:  ["abcd", "def", "xyz"], [5, 3, 12, 14, 1, 2, 3, 2, 10, 6, 6, 9, 7, 8, 7, 10, 8, 9, 6, 9, 9, 8, 3, 7, 7, 2]
output: "rij"
```

## Approach

Apply the formula per word.

## Complexity

- Time: O(total length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
