# Average Height of Buildings in Each Segment

**Difficulty:** Medium · **Source:** [LeetCode 2015](https://leetcode.com/problems/average-height-of-buildings-in-each-segment/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Buildings `[start, end, height]` cover half-open stretches of a street. Describe the street as segments `[left, right, average]` (average rounded down), merging touching segments with equal averages and skipping empty ground.

## Example

```text
input:  [[1, 4, 2], [3, 9, 4]]
output: [[1, 3, 2], [3, 4, 3], [4, 9, 4]]
```

## Approach

**Sweep the endpoints**, keeping the total height and the number of buildings.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
