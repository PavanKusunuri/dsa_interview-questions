# Sum of Beauty of All Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1781](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/)

## Problem

Beauty is (highest letter frequency) minus (lowest non-zero frequency). Sum it over all substrings.

## Example

```text
input:  "aabcb"
output: 5
```

## Approach

Fix the start and extend the end, updating counts incrementally. The min and max are over at most 26 letters.

## Complexity

- Time: O(26 * n^2)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
