# Cost to Make All Bits Equal

**Difficulty:** Medium · **Source:** [LeetCode 2712](https://leetcode.com/problems/minimum-cost-to-make-all-characters-equal/)

## Problem

Flipping the prefix up to `i` costs `i + 1`; flipping the suffix from `i` costs `n - i`. Make all bits equal.

## Example

```text
input:  "0011"
output: 2
```

## Approach

Every boundary where neighbours differ must be flipped once, using the **cheaper** side.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
