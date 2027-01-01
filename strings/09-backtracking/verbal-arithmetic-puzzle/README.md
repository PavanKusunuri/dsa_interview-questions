# Verbal Arithmetic Puzzle

**Difficulty:** Hard · **Source:** [LeetCode 1307](https://leetcode.com/problems/verbal-arithmetic-puzzle/)

## Problem

Can letters be given distinct digits so the words add up to the result, with no leading zeros?

## Example

```text
input:  ["SEND", "MORE"], "MONEY"
output: true
```

## Approach

Backtrack **column by column** from the right. The result digit of each column is forced by the sum, which prunes far more than trying all assignments.

## Complexity

- Time: O(10!) worst case
- Space: O(letters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
