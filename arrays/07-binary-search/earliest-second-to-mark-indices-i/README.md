# Earliest Second to Mark Indices I

**Difficulty:** Medium · **Source:** [LeetCode 3048](https://leetcode.com/problems/earliest-second-to-mark-indices-i/)

## Problem

Earliest second by which every index can be decremented to zero and marked.

## Example

```text
input:  [2, 2, 0], [2, 2, 2, 2, 3, 2, 2, 1]
output: 8
```

## Approach

**Binary search the time**; mark each index at its last chance and check enough decrement seconds come first.

## Complexity

- Time: O(m log m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
