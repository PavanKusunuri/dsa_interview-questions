# Shortest Unsorted Continuous Subarray

**Difficulty:** Medium · **Source:** [LeetCode 581](https://leetcode.com/problems/shortest-unsorted-continuous-subarray/)

## Problem

Length of the shortest subarray that, once sorted, sorts the whole array.

## Example

```text
input:  [2, 6, 4, 8, 10, 9, 15]
output: 5
```

## Approach

The right end is the last element smaller than the **running maximum**; the left end mirrors this with the running minimum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
