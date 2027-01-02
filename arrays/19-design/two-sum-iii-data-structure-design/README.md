# Two Sum III - Data structure design

**Difficulty:** Easy · **Source:** [LeetCode 170](https://leetcode.com/problems/two-sum-iii-data-structure-design/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design a structure that accepts numbers with `add(number)` and answers `find(value)`: is there a pair of stored numbers (two separate entries) summing to `value`?

## Example

```text
operations: ["TwoSum", "add", "add", "add", "find", "find"]
arguments:  [[], [1], [3], [5], [4], [7]]
results:    [null, null, null, null, true, false]
```

## Approach

Keep a **count of each number**; for `find`, check each number's complement.

## Complexity

- Time: O(1) add, O(n) find
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
