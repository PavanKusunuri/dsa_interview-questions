# Summary Ranges

**Difficulty:** Easy · **Source:** [LeetCode 228](https://leetcode.com/problems/summary-ranges/)

## Problem

Summarise a sorted list of distinct integers as ranges like `"a->b"`.

## Example

```text
input:  [0, 1, 2, 4, 5, 7]
output: ["0->2", "4->5", "7"]
```

## Approach

Extend each range while the next value is **exactly one more**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
