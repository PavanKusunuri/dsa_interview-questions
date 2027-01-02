# Maximum Number of Groups Getting Fresh Donuts

**Difficulty:** Hard · **Source:** [LeetCode 1815](https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/)

## Problem

Order groups so that as many as possible start on a fresh batch of donuts.

## Example

```text
input:  3, [1, 2, 3, 4, 5, 6]
output: 4
```

## Approach

Only sizes modulo the batch matter. Memoise on the **remaining count of each remainder** and the current leftover.

## Complexity

- Time: exponential in batchSize, small in practice
- Space: O(states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
