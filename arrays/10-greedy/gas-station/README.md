# Gas Station

**Difficulty:** Medium · **Source:** [LeetCode 134](https://leetcode.com/problems/gas-station/)

## Problem

Find the gas station from which a full clockwise loop is possible, or -1.

## Example

```text
input:  [1, 2, 3, 4, 5], [3, 4, 5, 1, 2]
output: 3
```

## Approach

If the total gas covers the total cost an answer exists. Whenever the tank runs dry, **no earlier start works**, so restart just after.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
