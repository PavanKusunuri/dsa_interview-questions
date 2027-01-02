# Next Greater Element IV

**Difficulty:** Hard · **Source:** [LeetCode 2454](https://leetcode.com/problems/next-greater-element-iv/)

## Problem

For each element, the second later element that is greater.

## Example

```text
input:  [2, 4, 0, 9, 6]
output: [9, 6, 6, -1, -1]
```

## Approach

**Two stacks**: elements waiting for a first greater value, and those waiting for a second.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
