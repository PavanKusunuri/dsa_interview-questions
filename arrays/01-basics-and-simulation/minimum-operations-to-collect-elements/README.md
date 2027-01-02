# Minimum Operations to Collect Elements

**Difficulty:** Easy · **Source:** [LeetCode 2869](https://leetcode.com/problems/minimum-operations-to-collect-elements/)

## Problem

Pops from the end needed to collect every number from 1 to `k`.

## Example

```text
input:  [3, 1, 5, 4, 2], 2
output: 4
```

## Approach

Walk backwards until **all wanted values are seen**.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
