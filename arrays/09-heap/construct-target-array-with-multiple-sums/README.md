# Construct Target Array With Multiple Sums

**Difficulty:** Hard · **Source:** [LeetCode 1354](https://leetcode.com/problems/construct-target-array-with-multiple-sums/)

## Problem

Starting from all ones, repeatedly replace an element by the array sum. Can you reach `target`?

## Example

```text
input:  [9, 3, 5]
output: true
```

## Approach

**Work backwards**: the largest element was the last one written. Use a modulo to undo many steps at once.

## Complexity

- Time: O(n + log(max) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
