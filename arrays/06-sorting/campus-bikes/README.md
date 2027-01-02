# Campus Bikes

**Difficulty:** Medium · **Source:** [LeetCode 1057](https://leetcode.com/problems/campus-bikes/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Repeatedly pair the closest free worker and bike (ties: lower worker, then lower bike). Return the bike of each worker.

## Example

```text
input:  [[0, 0], [2, 1]], [[1, 2], [3, 3]]
output: [1, 0]
```

## Approach

Bucket all pairs **by distance** and hand them out in order.

## Complexity

- Time: O(WB + D)
- Space: O(WB)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
