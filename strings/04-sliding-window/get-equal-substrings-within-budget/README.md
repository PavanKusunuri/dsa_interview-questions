# Get Equal Substrings Within Budget

**Difficulty:** Medium · **Source:** [LeetCode 1208](https://leetcode.com/problems/get-equal-substrings-within-budget/)

## Problem

Changing `s[i]` into `t[i]` costs the absolute difference of their codes. Find the longest substring convertible within `max_cost`.

## Example

```text
input:  "abcd", "bcdf", 3
output: 3
```

## Approach

Costs are non-negative, so this is "longest window with sum at most `max_cost`".

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
