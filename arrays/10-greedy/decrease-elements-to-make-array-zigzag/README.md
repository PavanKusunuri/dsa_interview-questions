# Decrease Elements To Make Array Zigzag

**Difficulty:** Medium · **Source:** [LeetCode 1144](https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/)

## Problem

Fewest decrements to make the array zigzag.

## Example

```text
input:  [1, 2, 3]
output: 2
```

## Approach

Choose which parity is the **valleys**; lower each valley below its smaller neighbour.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
