# Last Substring in Lexicographical Order

**Difficulty:** Hard · **Source:** [LeetCode 1163](https://leetcode.com/problems/last-substring-in-lexicographical-order/)

## Problem

Return the largest substring of `s` in dictionary order.

## Example

```text
input:  "abab"
output: "bab"
```

## Approach

The answer is always a **suffix**. Keep the best start `i` and a challenger `j`, comparing `k` characters ahead. Whoever loses can skip past everything compared, because those positions lose too.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
