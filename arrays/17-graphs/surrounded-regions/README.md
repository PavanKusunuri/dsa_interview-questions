# Surrounded Regions

**Difficulty:** Medium · **Source:** [LeetCode 130](https://leetcode.com/problems/surrounded-regions/)

## Problem

Capture every region of `O` that does not touch the border.

## Example

```text
input:      [["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "X", "O", "X"], ["X", "O", "X", "X"]]
after call: [["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "O", "X", "X"]]
```

## Approach

Mark the regions **reachable from the border**; everything else becomes `X`.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
