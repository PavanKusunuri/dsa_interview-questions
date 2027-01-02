# Maximize Consecutive Elements in an Array After Modification

**Difficulty:** Hard · **Source:** [LeetCode 3041](https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/)

## Problem

Longest run of consecutive values when each element may grow by one.

## Example

```text
input:  [2, 1, 5, 1, 1]
output: 3
```

## Approach

Sorted, keep the **best run ending at each value**, using the element as `x` or `x + 1`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
