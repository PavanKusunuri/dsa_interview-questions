# Paint House II

**Difficulty:** Hard · **Source:** [LeetCode 265](https://leetcode.com/problems/paint-house-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Paint `n` houses with `k` colours (given costs) so that adjacent houses differ. Return the minimum total cost.

## Example

```text
input:  [[1, 5, 3], [2, 9, 4]]
output: 5
```

## Approach

Only the **two cheapest totals** of the previous house matter.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
