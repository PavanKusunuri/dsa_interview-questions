# Assign Elements to Groups with Constraints

**Difficulty:** Medium · **Source:** [LeetCode 3447](https://leetcode.com/problems/assign-elements-to-groups-with-constraints/)

## Problem

Give each group the first element that divides its size.

## Example

```text
input:  [8, 4, 3, 2, 4], [4, 2]
output: [0, 0, -1, 1, 0]
```

## Approach

**Sieve**: each distinct element, in index order, claims all its unclaimed multiples.

## Complexity

- Time: O(V log V + n)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
