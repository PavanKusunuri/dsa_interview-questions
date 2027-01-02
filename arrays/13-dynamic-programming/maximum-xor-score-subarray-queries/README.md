# Maximum XOR Score Subarray Queries

**Difficulty:** Hard · **Source:** [LeetCode 3277](https://leetcode.com/problems/maximum-xor-score-subarray-queries/)

## Problem

Largest XOR score of any subarray within each query range.

## Example

```text
input:  [2, 8, 4, 32, 16, 1], [[0, 2], [1, 4], [0, 5]]
output: [12, 60, 60]
```

## Approach

The score obeys **`f(l, r) = f(l, r-1) ^ f(l+1, r)`**; take range maxima by length.

## Complexity

- Time: O(n^2 + q)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
