# Valid K-Unique Subarrays I

**Difficulty:** Hard · **Source:** [LeetCode 4033](https://leetcode.com/problems/valid-k-unique-subarrays-i/)

## Problem

Does a range hold exactly `k` distinct values, each an even number of times?

## Example

```text
input:  [1, 2, 2, 1], 2, [[0, 1], [0, 3], [1, 2]]
output: [false, true, false]
```

## Approach

Even counts mean a **zero XOR of random hashes** (with high probability); a Fenwick tree counts distinct values offline.

## Complexity

- Time: O((n + q) log n)
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
