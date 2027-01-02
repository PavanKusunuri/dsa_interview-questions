# Minimum Initial Strength to Defeat All Monsters

**Difficulty:** Medium · **Source:** [LeetCode 4008](https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/)

## Problem

Smallest starting strength that beats every monster.

## Example

```text
input:  [5, 10, 15], [[1, 1, 10]]
output: 30
```

## Approach

More strength never hurts: **binary search it** and simulate with a difference array of boosts.

## Complexity

- Time: O(n log S + b)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
