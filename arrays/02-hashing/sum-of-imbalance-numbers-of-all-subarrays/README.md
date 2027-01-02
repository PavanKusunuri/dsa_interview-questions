# Sum of Imbalance Numbers of All Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 2763](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/)

## Problem

Sum over all subarrays of the number of gaps in their sorted order.

## Example

```text
input:  [2, 3, 1, 4]
output: 3
```

## Approach

Gaps are **blocks of consecutive values minus one**; adding a new value changes the block count by its neighbours.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
