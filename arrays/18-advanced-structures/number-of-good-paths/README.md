# Number of Good Paths

**Difficulty:** Hard · **Source:** [LeetCode 2421](https://leetcode.com/problems/number-of-good-paths/)

## Problem

Count paths whose two ends are equal and nothing between is larger.

## Example

```text
input:  [1, 3, 2, 1, 3], [[0, 1], [0, 2], [2, 3], [2, 4]]
output: 6
```

## Approach

Add edges **in order of their larger value** with union-find, multiplying the counts of the maximum on both sides.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
