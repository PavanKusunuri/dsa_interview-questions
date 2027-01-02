# Find the Kth Smallest Sum of a Matrix With Sorted Rows

**Difficulty:** Hard · **Source:** [LeetCode 1439](https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/)

## Problem

The `k`-th smallest sum made by picking one element from each sorted row.

## Example

```text
input:  [[1, 3, 11], [2, 4, 6]], 5
output: 7
```

## Approach

Merge rows one at a time, **keeping only the `k` smallest sums**.

## Complexity

- Time: O(m k n log(kn))
- Space: O(kn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
