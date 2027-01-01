# Split Words by a Separator

**Difficulty:** Easy · **Source:** [LeetCode 2788](https://leetcode.com/problems/split-strings-by-separator/)

## Problem

Split every word on the separator and drop empty pieces.

## Example

```text
input:  ["one.two.three", "four.five", "six"], "."
output: ["one", "two", "three", "four", "five", "six"]
```

## Approach

Split, filter and flatten.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
