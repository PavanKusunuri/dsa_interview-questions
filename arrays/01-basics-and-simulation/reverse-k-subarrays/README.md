# Reverse K Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3865](https://leetcode.com/problems/reverse-k-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Cut the array into `k` equal parts and reverse each part.

## Example

```text
input:  [1, 2, 4, 3, 5, 6], 3
output: [2, 1, 3, 4, 6, 5]
```

## Approach

**Step through the parts** and reverse one slice at a time.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
