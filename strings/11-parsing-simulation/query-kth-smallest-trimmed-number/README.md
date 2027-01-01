# K-th Smallest After Trimming

**Difficulty:** Medium · **Source:** [LeetCode 2343](https://leetcode.com/problems/query-kth-smallest-trimmed-number/)

## Problem

For each query `[k, trim]`, keep the rightmost `trim` digits of every number and return the index of the `k`-th smallest.

## Example

```text
input:  ["102", "473", "251", "814"], [[1, 1], [2, 3], [4, 2], [1, 2]]
output: [2, 2, 1, 0]
```

## Approach

Sort indices by the trimmed text (equal lengths, so text order is numeric order), with the index as tie-break.

## Complexity

- Time: O(q * n log n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
