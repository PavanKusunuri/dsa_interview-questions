# Count Subarrays With K Distinct Integers

**Difficulty:** Hard · **Source:** [LeetCode 3859](https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/)

## Problem

Count subarrays with exactly `k` distinct values, each appearing `m` times.

## Example

```text
input:  [1, 2, 1, 2, 2], 2, 2
output: 2
```

## Approach

Two windows bound the starts with exactly `k`; a third pointer marks how far **all counts still reach `m`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
