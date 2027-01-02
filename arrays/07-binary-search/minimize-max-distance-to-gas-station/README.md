# Minimize Max Distance to Gas Station

**Difficulty:** Hard · **Source:** [LeetCode 774](https://leetcode.com/problems/minimize-max-distance-to-gas-station/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Add `k` gas stations anywhere on a line of stations so the largest gap is as small as possible. Return that gap.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 9
output: 0.5
```

## Approach

**Binary search the gap** `d`: each segment needs `ceil(length / d) - 1` new stations.

## Complexity

- Time: O(n log(range / eps))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
