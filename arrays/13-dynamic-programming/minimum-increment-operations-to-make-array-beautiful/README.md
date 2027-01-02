# Minimum Increment Operations to Make Array Beautiful

**Difficulty:** Medium · **Source:** [LeetCode 2919](https://leetcode.com/problems/minimum-increment-operations-to-make-array-beautiful/)

## Problem

Fewest increments so that every window of three has an element of at least `k`.

## Example

```text
input:  [2, 3, 0, 0, 2], 4
output: 3
```

## Approach

DP over the **position of the last raised element**, which is within the previous three.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
