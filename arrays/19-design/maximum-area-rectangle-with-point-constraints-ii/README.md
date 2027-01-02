# Maximum Area Rectangle With Point Constraints II

**Difficulty:** Hard · **Source:** [LeetCode 3382](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/)

## Problem

Largest empty axis-parallel rectangle with corners among many points.

## Example

```text
input:  [1, 1, 3, 3], [1, 3, 1, 3]
output: 4
```

## Approach

Sweep columns; a pair of vertically adjacent points closes a rectangle if **no later point touched that height range** (segment tree).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
