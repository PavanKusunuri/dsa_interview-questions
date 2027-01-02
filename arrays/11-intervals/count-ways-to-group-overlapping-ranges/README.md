# Count Ways to Group Overlapping Ranges

**Difficulty:** Medium · **Source:** [LeetCode 2580](https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/)

## Problem

Ways to split ranges into two groups with overlapping ones together.

## Example

```text
input:  [[6, 10], [5, 15]]
output: 2
```

## Approach

**Merge overlapping ranges**; each merged block chooses a group independently.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
