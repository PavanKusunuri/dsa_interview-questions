# Successful Pairs of Spells and Potions

**Difficulty:** Medium · **Source:** [LeetCode 2300](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/)

## Problem

For each spell, how many potions give a product of at least `success`.

## Example

```text
input:  [5, 1, 3], [1, 2, 3, 4, 5], 7
output: [4, 0, 3]
```

## Approach

Sort the potions and **binary search the smallest strength that works**.

## Complexity

- Time: O((n + m) log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
