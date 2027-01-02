# Alternating Groups III

**Difficulty:** Hard · **Source:** [LeetCode 3245](https://leetcode.com/problems/alternating-groups-iii/)

## Problem

Count alternating groups of any size on a circle while tiles change colour.

## Example

```text
input:  [0, 1, 1, 0, 1], [[2, 1, 0], [1, 4]]
output: [2]
```

## Approach

Track the **breaks between alternating runs** in order, with Fenwick trees over run lengths.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
