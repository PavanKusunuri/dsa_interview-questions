# K-th Smallest Remaining Even Integer in Subarray Queries

**Difficulty:** Hard · **Source:** [LeetCode 3911](https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/)

## Problem

The k-th even number not present in a subarray.

## Example

```text
input:  [1, 4, 7], [[0, 2, 1], [1, 1, 2], [0, 0, 3]]
output: [2, 6, 6]
```

## Approach

**Binary search** how many removed evens come before the answer.

## Complexity

- Time: O(n + q log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
