# Happy Students

**Difficulty:** Medium · **Source:** [LeetCode 2860](https://leetcode.com/problems/happy-students/)

## Problem

Number of group sizes that keep every student happy.

## Example

```text
input:  [1, 1]
output: 2
```

## Approach

After sorting, the group must be exactly the **first `s` students**, so check the boundary for each `s`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
