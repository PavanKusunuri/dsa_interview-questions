# Destroy Sequential Targets

**Difficulty:** Medium · **Source:** [LeetCode 2453](https://leetcode.com/problems/destroy-sequential-targets/)

## Problem

Smallest seed value that destroys the most evenly spaced targets.

## Example

```text
input:  [3, 7, 8, 1, 1, 5], 2
output: 1
```

## Approach

Targets destroyed together share a **remainder modulo `space`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
