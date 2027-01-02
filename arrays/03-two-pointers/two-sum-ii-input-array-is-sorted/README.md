# Two Sum II - Input Array Is Sorted

**Difficulty:** Medium · **Source:** [LeetCode 167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)

## Problem

In a sorted array, return the 1-based indices of the two numbers adding to `target`, using constant space.

## Example

```text
input:  [2, 7, 11, 15], 9
output: [1, 2]
```

## Approach

Pointers at both ends: move the left one up if the sum is **too small**, the right one down if too big.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
