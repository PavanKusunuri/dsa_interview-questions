# Teemo Attacking

**Difficulty:** Easy · **Source:** [LeetCode 495](https://leetcode.com/problems/teemo-attacking/)

## Problem

Total seconds poisoned when each attack restarts a fixed timer.

## Example

```text
input:  [1, 4], 2
output: 4
```

## Approach

Each attack adds the **smaller of the duration and the gap** to the next one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
