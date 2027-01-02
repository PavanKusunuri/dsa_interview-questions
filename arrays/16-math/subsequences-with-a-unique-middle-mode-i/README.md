# Subsequences with a Unique Middle Mode I

**Difficulty:** Hard · **Source:** [LeetCode 3395](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/)

## Problem

Count five-element subsequences whose middle value is the only mode.

## Example

```text
input:  [1, 1, 1, 1, 1, 1]
output: 6
```

## Approach

Per middle element, count picks with at least one more copy, then **subtract those where another value ties it**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
