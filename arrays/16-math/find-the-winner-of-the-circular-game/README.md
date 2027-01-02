# Find the Winner of the Circular Game

**Difficulty:** Medium · **Source:** [LeetCode 1823](https://leetcode.com/problems/find-the-winner-of-the-circular-game/)

## Problem

Every `k`-th friend in a circle leaves. Who remains?

## Example

```text
input:  5, 2
output: 3
```

## Approach

**Josephus recurrence:** the winner's index for `i` people is the one for `i - 1`, shifted by `k`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
