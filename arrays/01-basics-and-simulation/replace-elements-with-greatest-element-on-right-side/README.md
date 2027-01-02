# Replace Elements with Greatest Element on Right Side

**Difficulty:** Easy · **Source:** [LeetCode 1299](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/)

## Problem

Replace each element by the largest value to its right.

## Example

```text
input:  [17, 18, 5, 4, 6, 1]
output: [18, 6, 6, 6, 1, -1]
```

## Approach

Scan **from the right**, carrying the maximum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
