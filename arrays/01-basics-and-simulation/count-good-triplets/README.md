# Count Good Triplets

**Difficulty:** Easy · **Source:** [LeetCode 1534](https://leetcode.com/problems/count-good-triplets/)

## Problem

Count index triples whose three pairwise differences are within limits.

## Example

```text
input:  [3, 0, 1, 1, 9, 7], 7, 2, 3
output: 4
```

## Approach

**Try all triples**, skipping pairs that already fail.

## Complexity

- Time: O(n^3)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
