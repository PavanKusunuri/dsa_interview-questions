# Count the Number of Good Partitions

**Difficulty:** Hard · **Source:** [LeetCode 2963](https://leetcode.com/problems/count-the-number-of-good-partitions/)

## Problem

Ways to cut the array so no value appears in two pieces.

## Example

```text
input:  [1, 2, 3, 4]
output: 8
```

## Approach

**Merge the first-to-last ranges** of values; between merged blocks each cut is optional.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
