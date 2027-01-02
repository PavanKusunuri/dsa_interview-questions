# Number of Islands

**Difficulty:** Medium · **Source:** [LeetCode 200](https://leetcode.com/problems/number-of-islands/)

## Problem

Count islands of `'1'` cells joined up, down, left or right.

## Example

```text
input:  [["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"]]
output: 1
```

## Approach

From each unvisited land cell run a **flood fill** that marks the whole island.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
