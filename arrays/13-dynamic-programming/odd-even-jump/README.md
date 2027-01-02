# Odd Even Jump

**Difficulty:** Hard · **Source:** [LeetCode 975](https://leetcode.com/problems/odd-even-jump/)

## Problem

Count starting indices from which alternating "next higher" and "next lower" jumps reach the end.

## Example

```text
input:  [10, 13, 12, 14, 15]
output: 2
```

## Approach

Find each index's jump targets with a **monotonic stack over the indices sorted by value**, then fill reachability from the right.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
