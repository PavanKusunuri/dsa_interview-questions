# Koko Eating Bananas

**Difficulty:** Medium · **Source:** [LeetCode 875](https://leetcode.com/problems/koko-eating-bananas/)

## Problem

Smallest eating speed that finishes all piles within `h` hours, one pile per hour.

## Example

```text
input:  [3, 6, 7, 11], 8
output: 4
```

## Approach

A faster speed never hurts, so **binary search the answer**; a speed needs `sum(ceil(pile / k))` hours.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
