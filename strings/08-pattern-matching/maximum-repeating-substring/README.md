# Maximum Repeating Substring

**Difficulty:** Easy · **Source:** [LeetCode 1668](https://leetcode.com/problems/maximum-repeating-substring/)

## Problem

Find the largest `k` such that `word` repeated `k` times is a substring.

## Example

```text
input:  "ababc", "ab"
output: 2
```

## Approach

Keep appending `word` while the result still occurs.

## Complexity

- Time: O(n^2 / m) with naive search
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
