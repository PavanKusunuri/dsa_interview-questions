# Count Subarrays with Distant Sums

**Difficulty:** Hard · **Source:** [LeetCode 4051](https://leetcode.com/problems/count-subarrays-with-distant-sums/)

## Problem

Count subarrays whose sum is at least `k` away from `goal`.

## Example

```text
input:  [1, 2, 1], 4, 1
output: 5
```

## Approach

Count sums **at most `goal - k` or at least `goal + k`** against the earlier prefix sums, kept ordered (sorted list in Python, Fenwick tree in JavaScript).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
