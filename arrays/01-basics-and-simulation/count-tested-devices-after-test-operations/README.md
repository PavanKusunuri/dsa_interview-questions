# Count Tested Devices After Test Operations

**Difficulty:** Easy · **Source:** [LeetCode 2960](https://leetcode.com/problems/count-tested-devices-after-test-operations/)

## Problem

How many devices get tested when each test drains all later batteries by one.

## Example

```text
input:  [1, 1, 2, 1, 3]
output: 3
```

## Approach

A device is tested if its battery **exceeds the number already tested**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
