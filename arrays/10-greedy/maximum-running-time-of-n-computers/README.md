# Maximum Running Time of N Computers

**Difficulty:** Hard · **Source:** [LeetCode 2141](https://leetcode.com/problems/maximum-running-time-of-n-computers/)

## Problem

Longest time `n` computers can all run on swappable batteries.

## Example

```text
input:  2, [3, 3, 3]
output: 4
```

## Approach

A battery bigger than the average share **serves one computer alone**; remove it and average the rest.

## Complexity

- Time: O(m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
