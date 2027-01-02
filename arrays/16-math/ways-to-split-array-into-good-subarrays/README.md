# Ways to Split Array Into Good Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2750](https://leetcode.com/problems/ways-to-split-array-into-good-subarrays/)

## Problem

Ways to cut a binary array so each part has exactly one 1.

## Example

```text
input:  [0, 1, 0, 0, 1]
output: 3
```

## Approach

**Multiply the gaps** between consecutive ones: each is a choice of cut position.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
