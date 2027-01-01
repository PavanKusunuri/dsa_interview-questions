# Cheapest Way to Keep One Letter

**Difficulty:** Medium · **Source:** [LeetCode 3784](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/)

## Problem

Each position has a deletion cost. Make all remaining characters equal.

## Example

```text
input:  "aabaac", [1, 2, 3, 4, 1, 10]
output: 11
```

## Approach

Keep the letter with the **largest total cost** and delete everything else.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
