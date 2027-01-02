# Minimum Seconds to Equalize a Circular Array

**Difficulty:** Medium · **Source:** [LeetCode 2808](https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/)

## Problem

Seconds until a circular array can become all one value by copying neighbours.

## Example

```text
input:  [1, 2, 1, 2]
output: 1
```

## Approach

For each value the time is **half its largest circular gap**; take the best value.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
