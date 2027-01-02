# Maximum K to Sort a Permutation

**Difficulty:** Medium · **Source:** [LeetCode 3644](https://leetcode.com/problems/maximum-k-to-sort-a-permutation/)

## Problem

Largest `k` such that swaps between pairs with AND `k` can sort the permutation.

## Example

```text
input:  [0, 3, 2, 1]
output: 1
```

## Approach

`k` is the **AND of all misplaced values**, or 0 if already sorted.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
