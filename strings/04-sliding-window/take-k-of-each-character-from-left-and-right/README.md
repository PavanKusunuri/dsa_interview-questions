# Take K of Each Character From Left and Right

**Difficulty:** Medium · **Source:** [LeetCode 2516](https://leetcode.com/problems/take-k-of-each-character-from-left-and-right/)

## Problem

`s` has only `a`, `b`, `c`. Taking only from the two ends, find the minimum number of characters to take to get at least `k` of each, or -1.

## Example

```text
input:  "aabaaaacaabc", 2
output: 8
```

## Approach

Flip it: keep the **longest middle window** that leaves at least `k` of each outside. The answer is `n - window`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
