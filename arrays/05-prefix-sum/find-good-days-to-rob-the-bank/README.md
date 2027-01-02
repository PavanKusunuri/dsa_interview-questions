# Find Good Days to Rob the Bank

**Difficulty:** Medium · **Source:** [LeetCode 2100](https://leetcode.com/problems/find-good-days-to-rob-the-bank/)

## Problem

Days with enough non-increasing guards before and non-decreasing after.

## Example

```text
input:  [5, 3, 3, 3, 5, 6, 2], 2
output: [2, 3]
```

## Approach

Record the **run length ending at each day** from the left and from the right.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
