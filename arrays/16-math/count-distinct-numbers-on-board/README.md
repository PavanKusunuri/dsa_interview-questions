# Count Distinct Numbers on Board

**Difficulty:** Easy · **Source:** [LeetCode 2549](https://leetcode.com/problems/count-distinct-numbers-on-board/)

## Problem

How many numbers end up on the board after adding divisors-with-remainder-one.

## Example

```text
input:  5
output: 4
```

## Approach

`n` always brings `n - 1`, so eventually **2 to `n`** are all there; `n = 1` stays alone.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
