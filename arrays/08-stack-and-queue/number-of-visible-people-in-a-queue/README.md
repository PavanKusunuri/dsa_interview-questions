# Number of Visible People in a Queue

**Difficulty:** Hard · **Source:** [LeetCode 1944](https://leetcode.com/problems/number-of-visible-people-in-a-queue/)

## Problem

How many people to the right can each person see?

## Example

```text
input:  [10, 6, 8, 5, 11, 9]
output: [3, 1, 2, 1, 1, 0]
```

## Approach

Scan from the right with a **decreasing stack**: everyone popped is visible, plus the next taller one.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
