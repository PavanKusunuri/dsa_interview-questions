# Sort Colors

**Difficulty:** Medium · **Source:** [LeetCode 75](https://leetcode.com/problems/sort-colors/)

## Problem

Sort an array of 0s, 1s and 2s in one pass without a library sort.

## Example

```text
input:      [2, 0, 2, 1, 1, 0]
after call: [0, 0, 1, 1, 2, 2]
```

## Approach

**Dutch national flag:** grow a region of 0s from the left and of 2s from the right while scanning the middle.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
