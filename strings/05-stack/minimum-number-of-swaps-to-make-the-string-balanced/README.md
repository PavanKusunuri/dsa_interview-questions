# Minimum Swaps to Balance Brackets

**Difficulty:** Medium · **Source:** [LeetCode 1963](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/)

## Problem

Equal numbers of `[` and `]`. Find the minimum swaps to make the string balanced.

## Example

```text
input:  "][]["
output: 1
```

## Approach

Cancel matched pairs, leaving `m` unmatched pairs shaped like `]]][[[`. One swap fixes two of them, so the answer is `ceil(m / 2)`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
