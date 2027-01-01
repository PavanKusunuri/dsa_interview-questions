# Largest Number After Mutating a Substring

**Difficulty:** Medium · **Source:** [LeetCode 1946](https://leetcode.com/problems/largest-number-after-mutating-substring/)

## Problem

Replace the digits of one substring using the `change` table to get the largest number.

## Example

```text
input:  "132", [9, 8, 5, 0, 3, 6, 4, 2, 6, 8]
output: "832"
```

## Approach

Start at the first digit that **improves**, keep going while digits do not get worse, then stop.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
