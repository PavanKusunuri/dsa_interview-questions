# Linked List Components

**Difficulty:** Medium · **Source:** [LeetCode 817](https://leetcode.com/problems/linked-list-components/)

## Problem

Count groups of consecutive linked-list nodes whose values are in `nums`.

## Example

```text
input:  [0, 1, 2, 3], [0, 1, 3]
output: 2
```

## Approach

A group ends wherever a chosen value is **not followed by another chosen one**.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
