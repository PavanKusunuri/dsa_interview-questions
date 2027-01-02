# Maximal Rectangle

**Difficulty:** Hard · **Source:** [LeetCode 85](https://leetcode.com/problems/maximal-rectangle/)

## Problem

Largest all-ones rectangle in a binary matrix.

## Example

```text
input:  [["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]
output: 6
```

## Approach

Treat each row as the base of a **histogram** of consecutive ones and solve the largest-rectangle problem per row.

## Complexity

- Time: O(m n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
