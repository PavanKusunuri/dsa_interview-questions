# Minimum Removals to Achieve Target XOR

**Difficulty:** Medium · **Source:** [LeetCode 3877](https://leetcode.com/problems/minimum-removals-to-achieve-target-xor/)

## Problem

Fewest removals so the remaining XOR equals the target.

## Example

```text
input:  [1, 2, 3], 2
output: 1
```

## Approach

DP over reachable XOR values, keeping the **most elements** for each.

## Complexity

- Time: O(n 2^14)
- Space: O(2^14)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
