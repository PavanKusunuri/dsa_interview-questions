# Maximum Segment Sum After Removals

**Difficulty:** Hard · **Source:** [LeetCode 2382](https://leetcode.com/problems/maximum-segment-sum-after-removals/)

## Problem

Largest segment sum after each removal.

## Example

```text
input:  [1, 2, 5, 6, 1], [0, 3, 2, 4, 1]
output: [14, 7, 2, 2, 0]
```

## Approach

Go **backwards, adding elements back** and merging neighbours with union-find.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
