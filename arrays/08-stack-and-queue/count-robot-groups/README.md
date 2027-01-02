# Count Robot Groups

**Difficulty:** Medium · **Source:** [LeetCode 4045](https://leetcode.com/problems/count-robot-groups/)

## Problem

Groups left after faster robots catch and merge with those ahead.

## Example

```text
input:  [1, 5, 6, 20], [4, 3, 2, 3], 1
output: 2
```

## Approach

Form the initial groups, then from the right a group survives iff it is **no faster than the group ahead**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
