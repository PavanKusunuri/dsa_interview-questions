# Contains Duplicate II

**Difficulty:** Easy · **Source:** [LeetCode 219](https://leetcode.com/problems/contains-duplicate-ii/)

## Problem

Are there equal values at most `k` positions apart?

## Example

```text
input:  [1, 2, 3, 1], 3
output: true
```

## Approach

Remember each value's **last index** and check the distance.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
