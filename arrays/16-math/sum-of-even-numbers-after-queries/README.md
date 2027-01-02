# Sum of Even Numbers After Queries

**Difficulty:** Medium · **Source:** [LeetCode 985](https://leetcode.com/problems/sum-of-even-numbers-after-queries/)

## Problem

After each update, report the sum of the even values.

## Example

```text
input:  [1, 2, 3, 4], [[1, 0], [-3, 1], [-4, 0], [2, 3]]
output: [8, 6, 2, 4]
```

## Approach

Keep a **running even sum**: remove the old value before the update and add the new one after.

## Complexity

- Time: O(n + q)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
