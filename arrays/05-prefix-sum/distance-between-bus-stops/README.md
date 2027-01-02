# Distance Between Bus Stops

**Difficulty:** Easy · **Source:** [LeetCode 1184](https://leetcode.com/problems/distance-between-bus-stops/)

## Problem

Shorter of the two ways around a circular bus route.

## Example

```text
input:  [1, 2, 3, 4], 0, 1
output: 1
```

## Approach

Sum one direction; the other is **the total minus it**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
