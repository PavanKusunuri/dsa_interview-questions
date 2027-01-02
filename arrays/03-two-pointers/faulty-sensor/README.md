# Faulty Sensor

**Difficulty:** Easy · **Source:** [LeetCode 1826](https://leetcode.com/problems/faulty-sensor/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Two sensors recorded the same data, but one may have dropped one value and appended a wrong value at the end. Return `1`, `2`, or `-1` if undecidable.

## Example

```text
input:  [2, 3, 4, 5], [2, 1, 3, 4]
output: 1
```

## Approach

After the first mismatch, test which side looks like the **other shifted by one**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
