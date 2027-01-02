# Maximum Number of Tasks You Can Assign

**Difficulty:** Hard · **Source:** [LeetCode 2071](https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/)

## Problem

Most tasks that can be done when some workers may take a strength pill.

## Example

```text
input:  [3, 2, 1], [0, 3, 3], 1, 1
output: 3
```

## Approach

**Binary search `k`**: match the `k` easiest tasks to the `k` strongest workers, hardest first, using a pill only when needed.

## Complexity

- Time: O(n log^2 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
