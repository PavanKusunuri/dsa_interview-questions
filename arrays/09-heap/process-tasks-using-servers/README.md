# Process Tasks Using Servers

**Difficulty:** Medium · **Source:** [LeetCode 1882](https://leetcode.com/problems/process-tasks-using-servers/)

## Problem

Assign queued tasks to the lightest free server.

## Example

```text
input:  [3, 3, 2], [1, 2, 3, 2, 1, 2]
output: [2, 2, 0, 2, 1, 2]
```

## Approach

**Two heaps:** free servers by (weight, index) and busy ones by the time they finish.

## Complexity

- Time: O((n + m) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
