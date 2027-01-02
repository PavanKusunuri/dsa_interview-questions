# Maximum Number of Alloys

**Difficulty:** Medium · **Source:** [LeetCode 2861](https://leetcode.com/problems/maximum-number-of-alloys/)

## Problem

Most alloys one machine can make within the budget.

## Example

```text
input:  3, 2, 15, [[1, 1, 1], [1, 1, 10]], [0, 0, 0], [1, 2, 3]
output: 2
```

## Approach

For each machine, **binary search the number of alloys** by its purchase cost.

## Complexity

- Time: O(kn log(answer))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
