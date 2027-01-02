# Minimize Length of Array Using Operations

**Difficulty:** Medium · **Source:** [LeetCode 3012](https://leetcode.com/problems/minimize-length-of-array-using-operations/)

## Problem

Smallest array length after replacing pairs with their remainder.

## Example

```text
input:  [1, 4, 3, 1]
output: 1
```

## Approach

If some value is not a multiple of the minimum, reach 1; else the **copies of the minimum pair up**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
