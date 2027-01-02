# Maximum Frequency Score of a Subarray

**Difficulty:** Hard · **Source:** [LeetCode 2524](https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The score of an array is the sum of `value ^ frequency` over its distinct values, modulo `10^9 + 7`. Return the best score of a window of size `k`.

## Example

```text
input:  [1, 1, 1, 2, 1, 2], 3
output: 5
```

## Approach

Slide the window, **removing and re-adding one value's term** as its count changes.

## Complexity

- Time: O(n log V)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
