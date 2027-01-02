# Finding 3-Digit Even Numbers

**Difficulty:** Easy · **Source:** [LeetCode 2094](https://leetcode.com/problems/finding-3-digit-even-numbers/)

## Problem

All three-digit even numbers that can be built from the given digits.

## Example

```text
input:  [2, 1, 3, 0]
output: [102, 120, 130, 132, 210, 230, 302, 310, 312, 320]
```

## Approach

**Try every even number** from 100 to 998 against the digit counts.

## Complexity

- Time: O(n + 450 * 10)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
