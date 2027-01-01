# Laser Beams in a Bank

**Difficulty:** Medium · **Source:** [LeetCode 2125](https://leetcode.com/problems/number-of-laser-beams-in-a-bank/)

## Problem

Beams join devices in consecutive non-empty rows. Count them.

## Example

```text
input:  ["011001", "000000", "010100", "001000"]
output: 8
```

## Approach

Multiply the device counts of neighbouring non-empty rows.

## Complexity

- Time: O(rows * cols)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
