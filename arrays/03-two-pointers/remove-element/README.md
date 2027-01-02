# Remove Element

**Difficulty:** Easy · **Source:** [LeetCode 27](https://leetcode.com/problems/remove-element/)

## Problem

Remove every copy of `val` in place and return how many elements remain.

## Example

```text
input:  [3, 2, 2, 3], 3
result: length 2, contents [2, 2]
```

## Approach

Copy each element that is not `val` to a **write pointer**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
