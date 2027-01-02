# Number of Distinct Islands II

**Difficulty:** Hard · **Source:** [LeetCode 711](https://leetcode.com/problems/number-of-distinct-islands-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count islands of distinct shape, where rotations and reflections also count as the same shape.

## Example

```text
input:  [[1, 1, 0, 0, 0], [1, 0, 0, 0, 0], [0, 0, 0, 0, 1], [0, 0, 0, 1, 1]]
output: 1
```

## Approach

Apply all **8 symmetries**, normalise each, and keep the smallest as the island's signature.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
