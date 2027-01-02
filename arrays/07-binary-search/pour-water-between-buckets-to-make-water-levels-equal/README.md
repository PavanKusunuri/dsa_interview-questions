# Pour Water Between Buckets to Make Water Levels Equal

**Difficulty:** Medium · **Source:** [LeetCode 2137](https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Pouring water between buckets spills `loss` percent. Return the highest equal level reachable.

## Example

```text
input:  [1, 2, 7], 80
output: 2.0
```

## Approach

**Binary search the level**: the surplus, after losses, must cover the deficit.

## Complexity

- Time: O(n log(M / eps))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
