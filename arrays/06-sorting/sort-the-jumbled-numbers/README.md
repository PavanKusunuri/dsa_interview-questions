# Sort the Jumbled Numbers

**Difficulty:** Medium · **Source:** [LeetCode 2191](https://leetcode.com/problems/sort-the-jumbled-numbers/)

## Problem

Sort numbers by their value after each digit is translated through `mapping`, keeping ties in input order.

## Example

```text
input:  [8, 9, 4, 0, 2, 1, 3, 5, 7, 6], [991, 338, 38]
output: [338, 38, 991]
```

## Approach

Sort with the **translated number as the key**; the built-in sort is stable.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
