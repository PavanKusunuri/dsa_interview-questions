# Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values

**Difficulty:** Medium · **Source:** [LeetCode 3572](https://leetcode.com/problems/maximize-ysum-by-picking-a-triplet-of-distinct-xvalues/)

## Problem

Largest sum of three `y` values whose `x` values differ.

## Example

```text
input:  [1, 2, 1, 3, 2], [5, 3, 4, 6, 2]
output: 14
```

## Approach

Keep the **best `y` per `x`** and add the top three.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
