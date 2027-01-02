# Reducing Dishes

**Difficulty:** Hard · **Source:** [LeetCode 1402](https://leetcode.com/problems/reducing-dishes/)

## Problem

Choose and order dishes to maximise the sum of time times satisfaction.

## Example

```text
input:  [-1, -8, 0, 5, -9]
output: 14
```

## Approach

Take dishes from best to worst **while the running sum stays positive**; each one shifts the earlier ones later.

## Complexity

- Time: O(n log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
