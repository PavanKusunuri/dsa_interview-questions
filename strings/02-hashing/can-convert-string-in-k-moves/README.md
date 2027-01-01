# Can Convert String in K Moves

**Difficulty:** Medium · **Source:** [LeetCode 1540](https://leetcode.com/problems/can-convert-string-in-k-moves/)

## Problem

Move `i` (from 1 to `k`) may shift one not-yet-used position forward by `i` letters. Can `s` become `t`?

## Example

```text
input:  "input", "ouput", 9
output: true
```

## Approach

A position needing shift `d` can use moves `d`, `d+26`, `d+52`, … Count how many positions need each `d` and check the largest move required.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
