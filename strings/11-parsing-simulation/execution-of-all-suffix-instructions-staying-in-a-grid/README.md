# Instructions Executed from Each Start

**Difficulty:** Medium · **Source:** [LeetCode 2120](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/)

## Problem

From each instruction onwards, how many moves run before the robot would leave the grid?

## Example

```text
input:  3, [0, 1], "RRDDLU"
output: [1, 5, 4, 3, 1, 0]
```

## Approach

Simulate every suffix; the limits are small.

## Complexity

- Time: O(m^2)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
