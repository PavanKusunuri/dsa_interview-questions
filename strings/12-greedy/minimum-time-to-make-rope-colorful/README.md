# Minimum Time to Make Rope Colorful

**Difficulty:** Medium · **Source:** [LeetCode 1578](https://leetcode.com/problems/minimum-time-to-make-rope-colorful/)

## Problem

Remove balloons (each with a time) so no two neighbours share a colour, minimising total time.

## Example

```text
input:  "abaac", [1, 2, 3, 4, 5]
output: 3
```

## Approach

In each run of equal colours keep only the **most expensive** one: add the smaller of the two at every conflict and keep the larger.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
