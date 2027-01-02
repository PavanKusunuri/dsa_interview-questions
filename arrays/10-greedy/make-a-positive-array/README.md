# Make a Positive Array

**Difficulty:** Medium · **Source:** [LeetCode 3511](https://leetcode.com/problems/make-a-positive-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Every subarray of three or more elements must have a positive sum. Changing an element to any huge value costs 1. Return the fewest changes.

## Example

```text
input:  [-10, 15, -12]
output: 1
```

## Approach

Scan prefix sums; when a subarray fails, **change its last element**, which fixes everything through that point, and start afresh.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
