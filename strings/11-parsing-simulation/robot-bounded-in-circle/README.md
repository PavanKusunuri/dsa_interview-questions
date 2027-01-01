# Robot Bounded In Circle

**Difficulty:** Medium · **Source:** [LeetCode 1041](https://leetcode.com/problems/robot-bounded-in-circle/)

## Problem

A robot repeats the instructions `G`, `L`, `R` forever. Does it stay within a circle?

## Example

```text
input:  "GGLLGG"
output: true
```

## Approach

After one pass it is bounded if it is back at the origin, or no longer facing north (then 2 or 4 passes cancel the displacement).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
