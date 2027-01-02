# Pour Water

**Difficulty:** Medium · **Source:** [LeetCode 755](https://leetcode.com/problems/pour-water/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Drop `volume` units of water one at a time at index `k`. Each unit flows left if it can reach a lower spot, otherwise right, otherwise stays. Return the final heights.

## Example

```text
input:  [2, 1, 1, 2, 1, 2, 2], 4, 3
output: [2, 2, 2, 3, 2, 2, 2]
```

## Approach

**Simulate each unit**: walk while the level does not rise, remembering the last strictly lower spot.

## Complexity

- Time: O(volume * n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
