# Maximum Binary String After Change

**Difficulty:** Medium · **Source:** [LeetCode 1702](https://leetcode.com/problems/maximum-binary-string-after-change/)

## Problem

You may turn `00` into `10`, or `10` into `01`, any number of times. Make the largest string.

## Example

```text
input:  "000110"
output: "111011"
```

## Approach

All zeros after the first can be gathered and merged, leaving **one zero** at position `first_zero + zeros - 1`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
