# Can Place Flowers

**Difficulty:** Easy · **Source:** [LeetCode 605](https://leetcode.com/problems/can-place-flowers/)

## Problem

Can `n` more flowers be planted with no two adjacent?

## Example

```text
input:  [1, 0, 0, 0, 1], 1
output: true
```

## Approach

**Plant greedily** wherever both neighbours are empty.

## Complexity

- Time: O(len)
- Space: O(len)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
