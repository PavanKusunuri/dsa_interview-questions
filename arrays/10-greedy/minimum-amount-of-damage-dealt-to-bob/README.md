# Minimum Amount of Damage Dealt to Bob

**Difficulty:** Hard · **Source:** [LeetCode 3273](https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/)

## Problem

Least damage taken while defeating all enemies one at a time.

## Example

```text
input:  4, [1, 2, 3, 4], [4, 5, 6, 8]
output: 39
```

## Approach

Exchange argument: kill in order of **damage per second of kill time**, highest first.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
