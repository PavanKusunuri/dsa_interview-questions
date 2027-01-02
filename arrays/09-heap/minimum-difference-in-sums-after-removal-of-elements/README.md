# Minimum Difference in Sums After Removal of Elements

**Difficulty:** Hard · **Source:** [LeetCode 2163](https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/)

## Problem

Remove a third of the elements to minimise first half sum minus second half sum.

## Example

```text
input:  [3, 1, 2]
output: -1
```

## Approach

For each split, take the **`n` smallest on the left** and the **`n` largest on the right**, maintained with heaps.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
