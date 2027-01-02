# Maximum White Tiles Covered by a Carpet

**Difficulty:** Medium · **Source:** [LeetCode 2271](https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/)

## Problem

Most white tiles one carpet of a given length can cover.

## Example

```text
input:  [[1, 5], [10, 11], [12, 18], [20, 25], [30, 32]], 10
output: 9
```

## Approach

Start the carpet at each block; a **sliding window** counts whole blocks plus the partial one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
