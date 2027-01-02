# Find Servers That Handled Most Number of Requests

**Difficulty:** Hard · **Source:** [LeetCode 1606](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/)

## Problem

Which servers handle the most requests under a round-robin-with-skipping rule?

## Example

```text
input:  3, [1, 2, 3, 4, 5], [5, 2, 3, 3, 3]
output: [1]
```

## Approach

Keep busy servers in a **min-heap by finish time** and free servers in a sorted list; binary search for the next free one.

## Complexity

- Time: O(n log k) plus list updates
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
