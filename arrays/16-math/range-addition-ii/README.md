# Range Addition II

**Difficulty:** Easy · **Source:** [LeetCode 598](https://leetcode.com/problems/range-addition-ii/)

## Problem

After incrementing top-left rectangles, how many cells hold the maximum?

## Example

```text
input:  3, 3, [[2, 2], [3, 3]]
output: 4
```

## Approach

The maximum is where **all rectangles overlap**: the smallest height times the smallest width.

## Complexity

- Time: O(k)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
