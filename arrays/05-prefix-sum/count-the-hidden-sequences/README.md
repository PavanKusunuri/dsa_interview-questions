# Count the Hidden Sequences

**Difficulty:** Medium · **Source:** [LeetCode 2145](https://leetcode.com/problems/count-the-hidden-sequences/)

## Problem

Count sequences with the given differences that stay within bounds.

## Example

```text
input:  [1, -3, 4], 1, 6
output: 2
```

## Approach

Only the **spread of the prefix sums** matters: count the possible starting values.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
