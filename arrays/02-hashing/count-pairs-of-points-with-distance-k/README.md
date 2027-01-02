# Count Pairs of Points With Distance k

**Difficulty:** Medium · **Source:** [LeetCode 2857](https://leetcode.com/problems/count-pairs-of-points-with-distance-k/)

## Problem

Count point pairs at an exact XOR distance `k`.

## Example

```text
input:  [[1, 2], [4, 2], [1, 3], [5, 2]], 5
output: 2
```

## Approach

`k` is small: try **every split of `k`** into the two coordinate XORs and look the partner up.

## Complexity

- Time: O(nk)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
