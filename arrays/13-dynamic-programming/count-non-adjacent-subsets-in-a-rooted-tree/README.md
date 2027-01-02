# Count Non Adjacent Subsets in a Rooted Tree

**Difficulty:** Hard · **Source:** [LeetCode 3939](https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/)

## Problem

Count independent node sets whose value sum is divisible by `k`.

## Example

```text
input:  [-1, 0, 1], [1, 2, 3], 3
output: 1
```

## Approach

Tree DP over **remainders**, merging each child into its parent with and without the parent taken.

## Complexity

- Time: O(nk^2)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
