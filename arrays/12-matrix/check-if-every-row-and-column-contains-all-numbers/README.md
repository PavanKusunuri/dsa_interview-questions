# Check if Every Row and Column Contains All Numbers

**Difficulty:** Easy · **Source:** [LeetCode 2133](https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/)

## Problem

Does every row and column contain 1 to `n`?

## Example

```text
input:  [[1, 2, 3], [3, 1, 2], [2, 3, 1]]
output: true
```

## Approach

Values are already in range, so each line only needs **`n` distinct values**.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
