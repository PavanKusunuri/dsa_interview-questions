# Count Valid Suffix Sorts I

**Difficulty:** Medium · **Source:** [LeetCode 4107](https://leetcode.com/problems/count-valid-suffix-sorts-i/)

## Problem

Suffixes whose descending sort turns the array into the target.

## Example

```text
input:  [1, 2, 3], [3, 2, 1]
output: 1
```

## Approach

Need equal multisets, a **matching prefix before `i`** and a non-increasing target from `i`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
