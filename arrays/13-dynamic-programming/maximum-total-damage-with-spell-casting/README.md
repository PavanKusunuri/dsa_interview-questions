# Maximum Total Damage With Spell Casting

**Difficulty:** Medium · **Source:** [LeetCode 3186](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/)

## Problem

Largest total damage when spells within 2 of a chosen value are forbidden.

## Example

```text
input:  [1, 1, 3, 4]
output: 6
```

## Approach

House robber over **sorted distinct values**, with a pointer to the last compatible one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
