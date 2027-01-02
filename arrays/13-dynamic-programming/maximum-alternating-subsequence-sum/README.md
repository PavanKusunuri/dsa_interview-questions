# Maximum Alternating Subsequence Sum

**Difficulty:** Medium · **Source:** [LeetCode 1911](https://leetcode.com/problems/maximum-alternating-subsequence-sum/)

## Problem

Largest alternating sum of any subsequence.

## Example

```text
input:  [4, 2, 5, 3]
output: 7
```

## Approach

Track the best sum whose **last element was added** and whose last was subtracted.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
