# Assign Cookies

**Difficulty:** Easy · **Source:** [LeetCode 455](https://leetcode.com/problems/assign-cookies/)

## Problem

Most children satisfied, one cookie each, cookie size at least their greed.

## Example

```text
input:  [1, 2, 3], [1, 1]
output: 1
```

## Approach

Sort both and give each cookie to the **least greedy child still waiting**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
