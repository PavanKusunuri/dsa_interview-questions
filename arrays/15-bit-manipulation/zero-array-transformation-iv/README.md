# Zero Array Transformation IV

**Difficulty:** Medium · **Source:** [LeetCode 3489](https://leetcode.com/problems/zero-array-transformation-iv/)

## Problem

Fewest leading queries whose subsets can zero every element exactly.

## Example

```text
input:  [2, 0, 2], [[0, 2, 1], [0, 2, 1], [1, 1, 3]]
output: 2
```

## Approach

Each index is a **subset-sum bitset**; add queries until every target is reachable.

## Complexity

- Time: O(q n V / 64)
- Space: O(n V / 64)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
