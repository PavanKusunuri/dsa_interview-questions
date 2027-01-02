# Fair Distribution of Cookies

**Difficulty:** Medium · **Source:** [LeetCode 2305](https://leetcode.com/problems/fair-distribution-of-cookies/)

## Problem

Share bags among children so the largest total is as small as possible.

## Example

```text
input:  [8, 15, 10, 20, 8], 2
output: 31
```

## Approach

**Backtrack**, pruning branches that already reach the best and children with identical totals.

## Complexity

- Time: O(k^n)
- Space: O(n + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
