# Count Houses in a Circular Street

**Difficulty:** Easy · **Source:** [LeetCode 2728](https://leetcode.com/problems/count-houses-in-a-circular-street/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count the houses on a circular street (at most `k`) using only door operations.

## Example

```text
input:  [0, 0, 0, 0], 10
output: 4
```

## Approach

**Close every door** by walking `k` steps, open one, then walk until you meet it again.

## Complexity

- Time: O(k)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
