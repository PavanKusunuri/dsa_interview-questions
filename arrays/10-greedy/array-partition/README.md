# Array Partition

**Difficulty:** Easy · **Source:** [LeetCode 561](https://leetcode.com/problems/array-partition/)

## Problem

Pair up `2n` numbers to maximise the sum of the pair minimums.

## Example

```text
input:  [1, 4, 3, 2]
output: 4
```

## Approach

Sort and pair neighbours: **add every other element**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
