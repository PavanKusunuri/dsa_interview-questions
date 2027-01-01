# Minimum Number of Frogs Croaking

**Difficulty:** Medium · **Source:** [LeetCode 1419](https://leetcode.com/problems/minimum-number-of-frogs-croaking/)

## Problem

Overlapping `croak`s are mixed into one string. Find the fewest frogs, or -1 if invalid.

## Example

```text
input:  "croakcroak"
output: 1
```

## Approach

Track how many frogs are at each stage of `croak`. A letter moves one frog from the previous stage; `c` starts a croak. The peak number of active croaks is the answer.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
