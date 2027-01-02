# Number of Unequal Triplets in Array

**Difficulty:** Easy · **Source:** [LeetCode 2475](https://leetcode.com/problems/number-of-unequal-triplets-in-array/)

## Problem

Count index triples with three different values.

## Example

```text
input:  [4, 4, 2, 4, 3]
output: 3
```

## Approach

Process values in groups: pick **one before, one in, one after** the group.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
