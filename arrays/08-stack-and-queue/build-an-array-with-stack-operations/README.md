# Build an Array With Stack Operations

**Difficulty:** Medium · **Source:** [LeetCode 1441](https://leetcode.com/problems/build-an-array-with-stack-operations/)

## Problem

Give the push and pop operations that build `target` from the stream 1 to `n`.

## Example

```text
input:  [1, 3], 3
output: ["Push", "Push", "Pop", "Push"]
```

## Approach

For each number up to the last target: push it, and **pop it at once if unwanted**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
