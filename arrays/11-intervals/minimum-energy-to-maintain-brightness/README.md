# Minimum Energy to Maintain Brightness

**Difficulty:** Medium · **Source:** [LeetCode 3951](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/)

## Problem

Least energy to keep enough positions lit during the required times.

## Example

```text
input:  5, 5, [[6, 12]]
output: 14
```

## Approach

Each bulb lights three positions, so multiply **`ceil(b / 3)` by the merged duration**.

## Complexity

- Time: O(m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
