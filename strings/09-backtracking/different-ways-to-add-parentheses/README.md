# Different Ways to Add Parentheses

**Difficulty:** Medium · **Source:** [LeetCode 241](https://leetcode.com/problems/different-ways-to-add-parentheses/)

## Problem

Return the results of every way to bracket an expression of `+ - *`.

## Example

```text
input:  "2-1-1"
output: [0, 2]
```

## Approach

**Divide and conquer:** each operator can be the last one applied. Combine all left results with all right results, memoising sub-expressions.

## Complexity

- Time: O(Catalan(n) * n)
- Space: O(Catalan(n))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
