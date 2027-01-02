# Count of Unfinished Tasks After Each Shift

**Difficulty:** Medium · **Source:** [LeetCode 4012](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/)

## Problem

Unfinished tasks after each shift of a repeating task list.

## Example

```text
input:  [1, 4, 4], [9, 1, 4]
output: [0, 2, 1]
```

## Approach

Track the **work done in the current round** and binary search it in the prefix sums.

## Complexity

- Time: O(n + m log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
