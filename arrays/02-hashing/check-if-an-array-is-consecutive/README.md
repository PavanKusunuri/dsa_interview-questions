# Check if an Array Is Consecutive

**Difficulty:** Easy · **Source:** [LeetCode 2229](https://leetcode.com/problems/check-if-an-array-is-consecutive/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Is the array exactly a run of consecutive integers (in any order)?

## Example

```text
input:  [1, 3, 4, 2]
output: true
```

## Approach

All values **distinct** and `max - min == n - 1`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
