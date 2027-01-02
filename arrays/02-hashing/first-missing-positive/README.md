# First Missing Positive

**Difficulty:** Hard · **Source:** [LeetCode 41](https://leetcode.com/problems/first-missing-positive/)

## Problem

Smallest positive integer missing from the array, in linear time and constant space.

## Example

```text
input:  [1, 2, 0]
output: 3
```

## Approach

Use the array as its own hash table: **swap each value `v` into slot `v - 1`**, then find the first slot that is wrong.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
