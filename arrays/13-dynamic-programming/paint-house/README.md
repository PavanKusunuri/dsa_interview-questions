# Paint House

**Difficulty:** Medium · **Source:** [LeetCode 256](https://leetcode.com/problems/paint-house/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each of `n` houses is painted red, blue or green with given costs; adjacent houses must differ. Return the minimum total cost.

## Example

```text
input:  [[17, 2, 17], [16, 16, 5], [14, 3, 19]]
output: 10
```

## Approach

Keep the best total **ending in each colour**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
