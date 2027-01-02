# Maximum Points Activated with One Addition

**Difficulty:** Hard · **Source:** [LeetCode 3873](https://leetcode.com/problems/maximum-points-activated-with-one-addition/)

## Problem

Most points activated after adding one more point.

## Example

```text
input:  [[1, 1], [1, 2], [2, 2]]
output: 4
```

## Approach

**Union rows with columns**; the new point can join the two largest components.

## Complexity

- Time: O(n α)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
