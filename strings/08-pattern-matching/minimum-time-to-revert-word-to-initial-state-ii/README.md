# Time to Restore the Word II

**Difficulty:** Hard · **Source:** [LeetCode 3031](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/)

## Problem

The same question for words of length up to 1,000,000.

## Example

```text
input:  "abacaba", 3
output: 2
```

## Approach

The **Z-function** tells in O(1) whether the suffix at `t * k` is a prefix.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
