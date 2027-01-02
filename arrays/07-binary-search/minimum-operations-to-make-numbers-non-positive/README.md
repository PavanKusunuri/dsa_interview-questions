# Minimum Operations to Make Numbers Non-positive

**Difficulty:** Hard · **Source:** [LeetCode 2702](https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One operation lowers one chosen element by `x` and every other by `y < x`. Return the fewest operations to make all elements non-positive.

## Example

```text
input:  [3, 4, 1, 7, 6], 4, 2
output: 3
```

## Approach

**Binary search the count** `t`: everyone gets `t*y`; the rest must come from at most `t` extra boosts.

## Complexity

- Time: O(n log M)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
